import {layers} from "./layers.js";
import {fitSupports} from "./supports.js";
import {segment,baseSupports} from "./segments.js";

const move=([x,y],d,n)=>[x+[1,0,-1,0][d]*n,y+[0,1,0,-1][d]*n];
const rev=d=>(d+2)%4;
const flat=["s2","s4","s8","c2l","c2r","c4l","c4r","x2","w6"];
const down=["r2","r4","r8","cr4l","cr4r","wr6"];

function bend(k,d,pos,dir,z,a){
  const next=rev(dir),exit=move(pos,(dir+1)%4,a.inlet?-4:4);
  const entry=a.inlet?exit:pos,exitPt=a.inlet?pos:exit;
  const [ox,oy]=move(entry,(dir+3)%4,1);
  const mid=move(move(entry,dir,3),(dir+1)%4,2);
  const angle=dir*90-90;
  return {k,def:d,entry,exitPt,dir,next,ox,oy,bx:mid[0]-3,by:mid[1]-3,bw:6,bh:6,
    level:z+(a.inlet?d.drop:0),drop:d.drop,len:d.len,inlet:a.inlet,outlet:a.outlet,
    label:a.inlet?"Einlauf "+a.inlet:"Auslauf "+a.outlet,
    path:[{line:[entry,move(entry,dir,3)]},{arc:{c:mid,r:2,a0:angle,a1:angle+180}},
      {line:[move(exitPt,dir,3),exitPt]}]};
}
function piece(k,defs,pos,dir,z,a){
  if(k==="w6"||k==="wr6")return bend(k,defs[k],pos,dir,z,a);
  const q=segment(k,defs[k],pos,dir,z,a);
  q.def=defs[q.k];
  return q;
}


// Split a downstream lane into two independently routed goals. The switch
// envelope reserves both settings. The simulator tests fixed positions.
function split(a,defs,goal){
  const make=k=>segment(k,{...defs[k],drop:1},a.pos,a.dir,a.z,a);
  const q=make("c2l"),other=make("c2r");
  q.k="switch";
  q.def={...defs.c2l,name:"Weiche",inv:"switch",drop:1,color:"#f97316",shape:"c2l"};
  q.fork={next:other.next,path:other.path,exitPt:other.exitPt,def:{...q.def,shape:"c2r"}};
  q.goals=[a.outlet,goal];
  return q;
}

function advance(a,q){
  a.pos=a.inlet?q.entry:q.exitPt;
  a.dir=a.inlet?rev(q.dir):q.next;
  a.z+=a.inlet?q.drop:-q.drop;
  a.path.push(q);
}

export function woven({formats,wr6Stock,part,inputs,outputs,edges,hub:source,cap,need,limits,defs,rng,style,grid,plates}){
  const count=Math.min(plates,grid<20?1:grid<30?2:3);
  const width=count*20,height=28;
  if(!formats||!count||source.bw+8>width||source.bh+8>height||!inputs.length||!outputs.length)return;
  const factory=!!source.factory;
  const long=style==="langstrecke";
  if(long&&inputs.length>1){
    // Greedy set cover. Leave redundant high ports unused while retaining
    // a path to every outlet, including asymmetric custom distributors.
    const wanted=new Set(outputs.map((_,i)=>i+1)),chosen=[];
    while(wanted.size){
      const cover=inputs.map((p,i)=>({i,goals:edges.filter(e=>e.inlet===i+1&&wanted.has(e.outlet))}));
      const winner=cover.sort((a,b)=>b.goals.length-a.goals.length)[0];
      if(!winner.goals.length)return;
      chosen.push(winner.i);
      for(const e of winner.goals)wanted.delete(e.outlet);
    }
    inputs=chosen.map(i=>inputs[i]);
    edges=edges.filter(e=>chosen.includes(e.inlet-1)).map(e=>({...e,inlet:chosen.indexOf(e.inlet-1)+1}));
  }
  const maxForks=factory?0:Math.min(outputs.length,cap("switch"),cap("terminal")-outputs.length);
  if(maxForks+Number(factory)<need("switch"))return;
  const fast=style==="rasant",curvy=style==="kurvenreich";
  // Contacts are invariant under translations of the imported model.
  const contacts=factory?[[0,0]]:baseSupports({...source,bx:0,by:0});
  let best,score=-Infinity;
  const alternatives=[];
  for(let trial=0;trial<(factory?36:145);trial++){
    const lift=factory?count+1:count>=3?2:1;
    const dx=trial%3?0:Math.floor(rng()*5)*2-4;
    const left=width/2-Math.floor(source.bw/2)+dx,top=height/2-Math.floor(source.bh/2);
    const hub={...source,ox:left,oy:top,bx:left,by:top,base:lift,level:source.level+lift};
    if(factory){
      Object.assign(hub,split({pos:[left,top+1],dir:0,z:lift+1,outlet:1},defs,2),{label:"Zentrale Weiche",outlet:undefined});
    }
    const feet=contacts.map(([x,y])=>[x+left,y+top]);
    const space=layers(width,height,hub,cap);
    const {used,place,mark,rollback}=space;
    if(!feet.length||!feet.every(c=>space.pad(c,lift)))continue;
    const forks=factory?0:Math.max(need("switch"),Math.min(maxForks,trial%8===7?1:2));
    const offset=Math.floor(rng()*outputs.length);
    const paths=[...outputs.map((p,i)=>({p,outlet:i+1})),...inputs.map((p,i)=>({p,inlet:i+1}))].map(a=>({
      ...a,path:[],pos:[left+a.p.xy[0],top+a.p.xy[1]],dir:a.p.dir,z:a.p.level+lift
    }));
    const starts=Math.min(inputs.length,cap("terminal")-outputs.length-forks);
    const branches=[];
    let failed=false;
    for(const a of paths){
      const fork=a.outlet&&(a.outlet-1+offset)%outputs.length<forks;
      const keys=fork?["s4","s8","s2"]:rng()<.5?["s4","s2"]:["s2","s4"];
      const first=keys.map(k=>piece(k,defs,a.pos,a.dir,a.z,a)).find(q=>place(q,true));
      if(!first){failed=true;break;}
      first.connector=true;advance(a,first);
      if(fork){
        const goal=outputs.length+1+branches.length;
        const q=split(a,defs,goal);
        if(!place(q)){failed=true;break;}
        first.goals=q.goals;
        advance(a,q);
        branches.push({outlet:goal,pos:q.fork.exitPt,dir:q.fork.next,z:a.z,path:[],parent:a.outlet});
      }
    }
    if(failed)continue;
    paths.push(...branches);
    for(const a of paths){
      if(a.inlet||(!a.parent&&a.path.length===1))continue;
      const keys=["s2","s4"];
      const q=keys.map(k=>piece(k,defs,a.pos,a.dir,a.z,a)).find(p=>place(p));
      if(!q)continue;
      advance(a,q);
    }
    const target=factory?count*6+5-trial%3:count*5+1-trial%3;
    const order=paths.map(a=>({a,priority:(a.inlet?(trial%4===0?-3:trial%4===1?0:3):a.dir%2?-.25:0)+rng()})).sort((a,b)=>a.priority-b.priority);
    // Keep distinct candidate paths at each branch boundary. Rewind earlier
    // decisions if a later arm is boxed in, including all bearings and roofs.
    let budget=long?1100:640;
    function route(index){
      if(index===order.length)return true;
      const {a}=order[index];
      const length=Math.max(a.path.length+2,(long&&a.inlet?target+count*6:target)-(a.inlet?3:a.parent?5:a.path.length>1?3:0));
      const drops=a.inlet?Math.min(length-2,long?Math.ceil(length/4):count+1+(fast?1:0)):a.z;
      const descents=new Set();
      for(let j=0;j<drops;j++)descents.add(a.inlet?
        length-1-Math.round(j*(length-2)/(drops-.6)):a.path.length+Math.floor((j+.32)*(length-a.path.length)/drops));
      const beam=[],path=[];
      const reserved=order.slice(index+1).map(({a:b})=>move(b.pos,b.dir,1));
      const terminal=a.inlet?a.inlet<=starts?"start":"s2":"end";
      for(let pass=0;pass<2&&budget>0;pass++){
        let local=long?68:35;
        function search(pos,dir,z,i){
          if(--local<0||--budget<0)return false;
          const finish=i===length;
          const early=i>=(long&&a.inlet?Math.floor(length*.72):5)&&(a.inlet?z>=a.z+2:z===0);
          const keys=finish?[terminal]:[...(descents.has(i)?(a.inlet?[...down,...flat]:down):flat),...(early?[terminal]:[])];
          const options=[],roofs=used.tunnel||0;
          for(const [idx,k] of keys.entries()){
            const stop=finish||(early&&idx===keys.length-1);
            const id=defs[k].inv||"terminal";
            if((used[id]||0)>=cap(id))continue;
            const q=piece(k,defs,pos,dir,z,a);
            if(reserved.some(([x,y])=>x+1>q.bx&&x-1<q.bx+q.bw&&y+1>q.by&&y-1<q.by+q.bh))continue;
            const turn=q.next!==q.dir;
            const weight=(k==="x2"?-.45:0)+(descents.has(i)&&!q.drop?-2:0)+(turn?(curvy ? .24 : fast ? -.12 : .06):0)+(k.startsWith("w")?-.02:0)
              +(k==="s8"?(a.inlet ? .3 : -.2):0)+((used[id]||0)<need(id)?4:0);
            let bonus=0;
            if(a.inlet){const m=mark();if(!place(q))continue;bonus=q.crossing*.75+((used.tunnel||0)>roofs?1:0);rollback(m);}
            options.push({q,stop,s:stop?-1:rng()+weight+bonus});
          }
          options.sort((x,y)=>y.s-x.s);
          for(const {q,stop} of options){
            const m=mark();
            if(!place(q))continue;
            path.push(q);
            const done=stop||search(a.inlet?q.entry:q.exitPt,a.inlet?rev(q.dir):q.next,z+(a.inlet?q.drop:-q.drop),i+1);
            if(stop){
              if(a.inlet&&terminal==="s2"){q.openStart=true;q.label="Offener Start "+a.inlet;}
              const value=path.length+path.reduce((s,p)=>s+6*p.crossing+Number(p.depth>1)+(p.k.startsWith("w")?1:0)+p.len*.04,0)+2*(used.tunnel||0);
              beam.push({path:[...path],value});
            }
            path.pop();rollback(m);
            if(done)return true;
            if(budget<0)break;
          }
          return false;
        }
        search(a.pos,a.dir,a.z,a.path.length);
      }
      for(const option of beam.sort((x,y)=>y.value-x.value)){
        const m=mark();
        if(option.path.every(q=>place(q))){
          a.tail=option.path;
          if(route(index+1))return true;
        }
        rollback(m);
        if(budget<0)break;
      }
      return false;
    }
    if(!route(0))continue;
    paths.sort((a,b)=>(a.outlet||1000+a.inlet)-(b.outlet||1000+b.inlet));
    const full=a=>a.path.concat(a.tail);
    const original=[...paths.filter(a=>a.outlet).flatMap(full),hub,...paths.filter(a=>a.inlet).flatMap(a=>full(a).reverse())];
    for(const [threshold,raise] of [[9,true],[14,true],[9,false],[14,false],[0,false]]){
      const result=refine(original,hub,feet,width,height,cap,need,defs,threshold,raise);
      if(!result)continue;
      const {pieces,space,risk}=result;
      const {used}=space;
      const structural=used.tunnel||0;
      let tun=structural;
      for(const p of pieces)if(tun<need("tunnel")&&p.def.tun&&!p.tunnel){p.tunnel=true;tun++;}
      const inventory={...used,[part.id]:1};delete inventory.tunnel;
      // The mesh currently supports right-hand descending hairpins only.
      // Both stock sets supply left and right slides in matching pairs.
      if((inventory.wr6||0)>Math.ceil((wr6Stock??Infinity)/2))continue;
      const counts={...inventory,tunnel:tun,kugeln:1};
      if(Object.keys(limits).some(k=>k!=="bricks"&&k!=="rocker"&&((counts[k]||0)<need(k)||(counts[k]||0)>cap(k))))continue;
      const routes=edges.flatMap(e=>[{...e},...branches.filter(b=>b.parent===e.outlet).map(b=>({...e,outlet:b.outlet,via:b.parent}))]);
      const lengths=routes.map(e=>1+pieces.filter(q=>!q.factory&&(q.inlet===e.inlet||q.outlet===e.outlet||q.goals?.includes(e.outlet))).length);
      if(!lengths.length)continue;
      const crossings=pieces.reduce((s,q)=>s+(q.crossing||0),0);
      const turns=pieces.filter(p=>p.next!==undefined&&p.next!==p.dir&&!p.fork).length;
      const slides=pieces.filter(p=>p.k!==hub.k&&!p.fork&&p.drop).length;
      const min=Math.min(...lengths),max=Math.max(...lengths);
      const spans=long?routes.map(e=>pieces.reduce((s,q)=>s+(q.inlet===e.inlet||q.outlet===e.outlet||q.goals?.includes(e.outlet)?distance(q):0),0)):[0];
      const value=3*Math.min(...spans)+spans.reduce((s,n)=>s+n,0)/spans.length+10*raise-2*risk+4*min+lengths.reduce((s,v)=>s+v,0)/lengths.length+crossings*9+structural*10+
        pieces.filter(p=>p.depth>1).length+forks*18+(used.w6||0)+(used.wr6||0)+turns*(curvy ? .3 : .06)+pieces.length*.6;
      if(value<=score)continue;
      const plan={ok:true,network:{factory,layered:true,feet:feet.length,inputs:inputs.length,outputs:outputs.length+forks,edges:routes,plates:count},
        pieces,used:inventory,towers:space.towers,startLevel:Math.max(...pieces.map(p=>p.level)),bbox:[0,0,width,height],
        name:part.name+" · Mehrstöckig",tun,stats:{turns,slides,crossings,structural,min,max,trackUsed:pieces.length-inventory.terminal}};
      if(!fitSupports(plan,formats,need("bricks"),cap("bricks")))continue;
      if(best&&need("rocker"))alternatives.unshift(best);
      best=plan;score=value;
    }
  }
  if(!best)return;
  for(const candidate of [best,...alternatives.slice(0,3)]){
    const extended=extend(candidate,{...defs,rocker},cap,need,formats,limits,contacts);
    if(extended)return extended;
  }
}
// Rebuild in increasing elevation so that even a path grown before its
// lower neighbour can bear on a roof. Exchange flat pieces for ramps with
// identical horizontal ports, then re-check every pad and stock limit.
const slopes={s2:"r2",s4:"r4",s8:"r8",w6:"wr6",c4l:"cr4l",c4r:"cr4r"};
function refine(list,hub,feet,width,height,cap,need,defs,threshold,raise){
  const grid=layers(width,height,hub,cap);
  if(!feet.every(cell=>grid.pad(cell,hub.base+Number(raise))))return;
  const pieces=list.map(p=>{
    if(p===hub)return {...p};
    const q={...p};
    delete q.shift;delete q.tunnel;delete q.bearing;
    return q;
  });
  const inventory={};
  for(const p of pieces)inventory[p.def.inv]=(inventory[p.def.inv]||0)+1;
  // Lift the hub one storey if each independent outlet can absorb an
  // extra drop. Where a switch is present, both children must descend.
  if(raise){
    const affected=new Map();
    for(const p of pieces)if(p.outlet&&!p.goals){
      if(!affected.has(p.outlet))affected.set(p.outlet,[]);
      affected.get(p.outlet).push(p);
    }
    const ramps=new Set();
    for(const run of affected.values()){
      let distance=0,best=-1,choice;
      for(let i=0;i<run.length;i++){
        const p=run[i],to=defs[slopes[p.k]]?.inv;
        if(p.drop){distance=0;continue;}
        if(!p.connector&&to&&inventory[p.def.inv]>need(p.def.inv)&&(inventory[to]||0)<cap(to)){
          let after=0;
          for(let j=i+1;j<run.length&&!run[j].drop;j++)after+=run[j].len;
          const benefit=Math.min(distance,after)*2+p.len;
          if(benefit>best){best=benefit;choice=p;}
        }
        distance+=p.len;
      }
      if(!choice)return;
      ramps.add(choice);
      inventory[choice.def.inv]--;
      choice.k=slopes[choice.k];choice.def=defs[choice.k];choice.drop=1;
      inventory[choice.def.inv]=(inventory[choice.def.inv]||0)+1;
    }
    const lowered=new Set();
    for(const p of pieces){
      if(p.inlet||p.k===hub.k||!lowered.has(p.outlet))p.level++;
      if(ramps.has(p))lowered.add(p.outlet);
    }
    pieces.find(p=>p.k===hub.k).base++;
  }
  let next,flat=0,risk=0;
  for(let i=pieces.length-1;i>=0;i--){
    const q=pieces[i];
    if(!q.inlet)break;
    const first=next?.inlet!==q.inlet;
    if(first)flat=0;
    const id=q.def.inv,k=slopes[q.k],to=defs[k]?.inv;
    const start=pieces[i-1]?.inlet!==q.inlet;
    const nearStart=pieces[i-2]?.inlet!==q.inlet;
    if(threshold&&!first&&!start&&k&&!q.openStart&&inventory[id]>need(id)&&(inventory[to]||0)<cap(to)&&
       (!(q.k==="c4l"||q.k==="c4r")||!pieces[i-1]?.drop)&&(flat+q.len>threshold||nearStart&&flat>4)){
      inventory[id]--;inventory[to]=(inventory[to]||0)+1;
      q.k=k;q.def=defs[k];q.drop=q.def.drop;
    }
    q.level=(first?q.level-q.drop:next.level)+q.drop;
    flat=q.drop?0:flat+q.len;
    if(start)risk+=Math.max(0,flat-3)*4;
    risk+=Math.max(0,flat-14);
    next=q;
  }
  for(const q of pieces.slice().sort((a,b)=>a.level-b.level)){
    if(q.k!==hub.k&&!grid.place(q,q.connector))return;
  }
  for(const p of pieces)if(p.outlet){
    if(next?.outlet!==p.outlet)flat=0;
    flat=p.drop?0:flat+p.len;
    risk+=Math.max(0,flat-13);
    next=p;
  }
  return {pieces,space:grid,risk};
}

const rocker={name:"Wippe",size:"10×2",inv:"rocker",blk:[0,0,10,2],drop:1,len:10,color:"#db2777"};
function distance(p){
  if(p.k==="start"||p.k==="end"||p.openStart)return 1;
  return Math.hypot(p.drop*1.2,p.path.reduce((sum,s)=>sum+(s.arc?
    s.arc.r*Math.abs(s.arc.a1-s.arc.a0)*Math.PI/180:
    Math.hypot(...s.line[0].map((x,i)=>x-s.line[1][i]))),0));
}

function measure(plan){
  const paths=plan.network.edges.map(e=>{
    const route=plan.pieces.filter(q=>!q.factory&&(q.inlet===e.inlet||q.outlet===e.outlet||q.goals?.includes(e.outlet)));
    // Exclude the unknown trajectory inside the printed distributor.
    e.cm=Math.round(route.reduce((n,q)=>n+distance(q),0)*1.6);
    return route.length+1;
  });
  const cm=plan.network.edges.map(e=>e.cm);
  Object.assign(plan.stats,{min:Math.min(...paths),max:Math.max(...paths),cmMin:Math.min(...cm),
    cmMax:Math.max(...cm),cmMean:cm.reduce((s,n)=>s+n,0)/cm.length});
}

// Search from the endpoints outwards. Keep the port graph intact and
// repack actual bricks after each candidate, including the moving envelope.
function extend(plan,defs,cap,need,formats,limits,contacts){
  const hub=plan.pieces.find(q=>q.factory||q.def.shape==="network");
  const [, ,width,height]=plan.bbox;
  measure(plan);
  const baseline=plan.stats.cmMean;
  const ends=plan.pieces.filter(q=>q.openStart||q.k==="start"||q.k==="end");
  const length=q=>Math.min(...plan.network.edges.filter(e=>q.inlet?e.inlet===q.inlet:e.outlet===q.outlet).map(e=>e.cm));
  ends.sort((a,b)=>Number(!!a.inlet)-Number(!!b.inlet)||length(a)-length(b));
  const bends=["c2l","c2r","c4l","c4r"];
  for(const key of ends){
    const inbound=!!key.inlet;
    const index=plan.pieces.findIndex(q=>inbound?q.inlet===key.inlet&&(q.k==="start"||q.openStart):q.outlet===key.outlet&&q.k==="end");
    const end=plan.pieces[index];
    const patterns=[];
    // Rewind up to the nearest descent and try a longer approach.
    let j=index,flat=0;
    while(true){
      j+=inbound?1:-1;
      const q=plan.pieces[j];
      if(!q||q.connector||q.fork||q.goals||q.inlet!==end.inlet||q.outlet!==end.outlet)break;
      if(q.drop){
        if((plan.used.rocker||0)<cap("rocker")){
          for(const turn of [[],...bends.map(k=>[k])]){
            for(const lead of [[],["s2"],["s4"]]){
              const pattern=inbound?[...turn,...lead,"rocker","r2"]:[...turn,...lead,"rocker","s4"];
              patterns.push({pattern,j});
            }
          }
        }
        if(inbound)for(const k of bends){
          for(const straight of ["s4","s8"]){
            patterns.push({j,pattern:[straight,k,"r4"]},{j,pattern:[k,straight,"r4"]},{j,pattern:[straight,"r2"]});
            for(const turn of bends)patterns.push({j,pattern:[k,straight,turn,"r2"]});
          }
        }
        if(!inbound&&flat<12)for(const k of bends){
          patterns.push({j,pattern:[k,"s4","r2","s4"]},{j,pattern:["s4",k,"r2","s4"]});
        }
        break;
      }
      flat+=distance(q);
    }
    const add=(...pattern)=>patterns.push({pattern,j:index});
    if(inbound){
      for(const turn of bends){
        add(turn,"s4","r2");add("s4",turn,"r2");add(turn,"r2");
        if((plan.used.rocker||0)<cap("rocker"))add(turn,"rocker","r2");
      }
      add("s4","r2");add("s8","r2");add("s8","r4");
      for(const turn of bends){add(turn,"s8","r2");add("s8",turn,"r2");}
      if(!plan.pieces[index+1].drop)add("r4");
      if((plan.used.rocker||0)<cap("rocker"))add("rocker","r2");
    }else{
      if(flat<7)for(const turn of bends){add(turn,"s2");add("s2",turn);}
      if(flat<9){add("s4");add("s2");}
    }
    let chosen,score=0;
    for(const {pattern,j} of patterns){
      const seesaw=pattern.includes("rocker");
      const anchor=plan.pieces[j];
      let pos=inbound?anchor.exitPt:anchor.entry,dir=inbound?rev(anchor.next):anchor.dir,z=anchor.level-(inbound?anchor.drop:0);
      const extra=[];
      for(const k of [...pattern,end.k]){
        const p=piece(k,defs,pos,dir,z,end);
        extra.push(p);
        pos=inbound?p.entry:p.exitPt;
        dir=inbound?rev(p.dir):p.next;
        z+=inbound?p.drop:-p.drop;
      }
      Object.assign(extra.at(-1),{openStart:end.openStart,label:end.label});
      if(inbound)extra.reverse();
      if(extra.some(q=>q.bx<0||q.by<0||q.bx+q.bw>width||q.by+q.bh>height))continue;
      const start=Math.min(index,j),remove=1+Math.abs(index-j);
      const old=plan.pieces.slice(start,start+remove);
      const gain=extra.reduce((n,q)=>n+distance(q),0)-old.reduce((n,q)=>n+distance(q),0);
      const value=gain+pattern.length*.6+(seesaw?25:0);
      if(gain<=0||value<=score)continue;
      const pieces=plan.pieces.slice();
      pieces.splice(start,remove,...extra);
      const space=layers(width,height,hub,cap);
      if(!contacts.every(([x,y])=>space.pad([hub.bx+x,hub.by+y],hub.base)))continue;
      const rebuilt=pieces.map(p=>{
        if(p===hub)return p;
        const q={...p};delete q.tunnel;delete q.bearing;delete q.shift;
        return q;
      });
      if(!rebuilt.slice().sort((a,b)=>a.level-b.level).every(q=>q===hub||space.place(q,q.connector)))continue;
      const used={...space.used,[hub.k]:1},structural=used.tunnel||0;
      delete used.tunnel;
      let tun=structural;
      for(const q of rebuilt)if(tun<need("tunnel")&&q.def.tun&&!q.tunnel){q.tunnel=true;tun++;}
      if(tun<need("tunnel")||Object.keys(limits).some(k=>!["bricks","tunnel","kugeln","rocker"].includes(k)&&(used[k]||0)<need(k)))continue;
      const candidate={...plan,pieces:rebuilt,used,towers:space.towers,tun,
        startLevel:Math.max(...rebuilt.map(q=>q.level)),stats:{structural,
          crossings:rebuilt.reduce((n,q)=>n+(q.crossing||0),0),
          turns:rebuilt.filter(q=>q.next!==undefined&&q.next!==q.dir&&!q.fork).length,
          slides:rebuilt.filter(q=>q!==hub&&q.drop&&!q.fork&&q.k!=="rocker").length,
          trackUsed:rebuilt.length-used.terminal}};
      if(!fitSupports(candidate,formats,need("bricks"),cap("bricks")))continue;
      chosen=candidate;score=value;
    }
    if(chosen)plan=chosen;
  }
  measure(plan);plan.stats.beforeCm=baseline;
  return (plan.used.rocker||0)>=need("rocker")?plan:undefined;
}
