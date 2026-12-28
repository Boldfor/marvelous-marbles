import data from "./pieces.json" with {type:"json"};

export const lengths=[1,2,3,4,6,8];
export function brickStock(counts){
  const stock={1:0,2:0,3:0,4:0,6:0,8:0,tiles:0};
  for(const [id,n] of Object.entries(counts||{})){
    const set=data.presets[id];
    if(!n||!set?.inv.bricks)continue;
    if(!set.brickStock)return null;
    for(const key of Object.keys(stock))stock[key]+=set.brickStock[key]*n;
  }
  return lengths.some(n=>stock[n])?stock:null;
}

// The flat underside of a slide rests on its lower level. Keep the
// existing route and bridge bearings, including the four-stud support pads.
function bearings(plan){
  if(plan.network?.layered)return plan.towers;
  const bottoms=new Map();
  for(const p of plan.pieces){
    if(p.def.shape==="network")continue;
    for(let x=p.bx;x<p.bx+p.bw;x++)for(let y=p.by;y<p.by+p.bh;y++){
      const key=x+","+y;
      bottoms.set(key,Math.min(bottoms.get(key)??Infinity,p.level-p.drop));
    }
  }
  if(!plan.network){
    // For ordinary generated tracks find bearings under each elevated piece.
    // A lower lane or its clearance prevents a column from reaching the top.
    const towers=[];
    for(const p of plan.pieces){
      const h=p.level-p.drop;
      if(!h)continue;
      const pads=[];
      for(let x=p.bx;x<=p.bx+p.bw-2;x++)for(let y=p.by;y<=p.by+p.bh-2;y++){
        if([[x,y],[x+1,y],[x,y+1],[x+1,y+1]].every(c=>bottoms.get(c.join())===h))
          pads.push([x,y]);
      }
      if(!pads.length)return null;
      const distance=([x,y],[a,b])=>(x+1-a)**2+(y+1-b)**2;
      const near=point=>pads.sort((a,b)=>distance(a,point)-distance(b,point))[0];
      const first=near(p.entry);
      towers.push({cell:first,h,width:2});
      if(p.exitPt&&p.len>=4){
        const last=near(p.exitPt);
        if(Math.abs(last[0]-first[0])>=2||Math.abs(last[1]-first[1])>=2)
          towers.push({cell:last,h,width:2});
      }
    }
    return towers;
  }
  const sites=new Set();
  const towers=[];
  for(const t of plan.towers){
    const [x,y]=t.cell;
    let h=t.h;
    for(let i=x;i<x+2;i++)for(let j=y;j<y+2;j++){
      const key=i+","+j;
      if(sites.has(key)||i<0||j<0||i>=plan.bbox[2]||j>=plan.bbox[3])return null;
      sites.add(key);
      h=Math.min(h,bottoms.get(key)??h);
    }
    if(h>0)towers.push({...t,h});
  }
  return towers;
}

// Cover only fully supported pads. A brick never spans empty space.
// Alternate runs across layers to tie adjacent columns and plate seams.
export function pack(towers,stock,min=0,max=Infinity){
  const all=[];
  for(const {cell:[x,y],h,base=0} of towers)for(let z=base;z<h;z++)all.push({x,y,z});
  const key=(x,y,z)=>x+','+y+','+z;
  const keys=all.map(p=>key(p.x,p.y,p.z));
  const sites=new Map(keys.map((k,i)=>[k,i]));
  if(sites.size!==all.length)return null;
  const runs=[];
  for(const [i,p] of all.entries())for(const vertical of [false,true]){
    const ids=[i];
    for(let j=1;j<=3;j++){
      const next=sites.get(key(p.x+(vertical?0:2*j),p.y+(vertical?2*j:0),p.z));
      if(next===undefined)break;
      ids.push(next);
      runs.push({...p,vertical,ids:[...ids],n:ids.length*2});
    }
  }
  let best;
  for(let pass=0;pass<6;pass++){
    const remaining={...stock},blocks=[],covered=new Set();
    function add({x,y,z},n,vertical,offset=0){
      remaining[n]--;
      blocks.push({x:x+(vertical?0:offset),y:y+(vertical?offset:0),z,
        w:vertical?2:n,h:vertical?n:2,n});
    }
    for(const run of runs){
      const seam=!run.vertical&&Math.floor(run.x/20)!==Math.floor((run.x+run.n-1)/20);
      run.score=run.n*4+(seam?3:0)+((run.z+pass)%2===Number(run.vertical)?2:0)
        +((run.z+Math.floor((run.vertical?run.y:run.x)/2)+pass)%2)
        +(pass%3===0?-run.z:pass%3===1?run.z:0)*.05;
    }
    runs.sort((a,b)=>b.score-a.score);
    for(const r of runs){
      if(r.ids.some(i=>covered.has(i)))continue;
      if(remaining[r.n]&&blocks.length+all.length-covered.size-r.ids.length+1>=min){
        add(r,r.n,r.vertical);
      }else if(r.n===6&&remaining[3]>=2&&blocks.length+all.length-covered.size-1>=min){
        add(r,3,r.vertical);add(r,3,r.vertical,3);
      }else if(r.n===4&&remaining[3]&&remaining[1]&&(pass<2||!remaining[4])){
        const a=r.z%2?1:3;
        add(r,a,r.vertical);add(r,4-a,r.vertical,a);
      }else continue;
      for(const i of r.ids)covered.add(i);
    }
    for(const [i,p] of all.entries()){
      if(covered.has(i))continue;
      if(remaining[2])add(p,2,false);
      else if(remaining[1]>=2){
        add(p,1,!!(p.z%2));add(p,1,!!(p.z%2),1);
      }else break;
      covered.add(i);
    }
    if(covered.size!==all.length||blocks.length<min||blocks.length>max)continue;
    if(!best||blocks.length<best.length)best=blocks;
  }
  return best?.sort((a,b)=>a.z-b.z||a.y-b.y||a.x-b.x)??null;
}

export function fitSupports(plan,stock,min,max){
  const towers=bearings(plan);
  if(!towers)return false;
  const blocks=pack(towers,stock,min,max);
  if(!blocks?.length)return false;
  const used=Object.fromEntries(lengths.map(n=>[n,0]));
  for(const b of blocks)used[b.n]++;
  plan.supports={stock,used,blocks};
  plan.towers=towers;
  plan.bricks=blocks.length;
  return true;
}
