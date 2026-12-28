// Occupied intervals include the channel, rolling clearance (30.5 mm)
// and, separately, solid columns. All heights are measured in brick layers.
export function layers(width,height,hub,cap){
  const cells=Array.from({length:width*height},()=>[]);
  const towers=[],used={},log=[];
  const mark=()=>log.length;
  function rollback(n){while(log.length>n)log.pop()();}
  function pad([x,y],h){
    if(!h)return true;
    const stacks=[0,1,width,width+1].map(i=>cells[y*width+x+i]);
    let base=0,roof;
    for(const stack of stacks)for(const obj of stack){
      if(obj.lo>=h)continue;
      if(obj.hi>h)return false;
      if(obj.hi>base){base=obj.hi;roof=obj.q;}
    }
    if(base&&!roof?.def.tun)return false;
    if(roof){
      if(!stacks.every(s=>s.some(o=>o.q===roof)))return false;
      const offset=roof.dir%2?y+1-roof.by-roof.bh/2:x+1-roof.bx-roof.bw/2;
      if(Math.abs(offset)>(roof.k==="s8"?2:0.5)||roof.tunnel||(used.tunnel||0)>=cap("tunnel"))return false;
      roof.tunnel=roof.bearing=true;roof.shift=offset*(roof.dir>=2?-1:1);
      used.tunnel=(used.tunnel||0)+1;
      log.push(()=>{delete roof.shift;delete roof.tunnel;delete roof.bearing;used.tunnel--;});
    }
    if(base<h){
      towers.push({cell:[x,y],width:2,base,h});
      for(const s of stacks)s.push({lo:base,hi:h});
      log.push(()=>{towers.pop();for(const s of stacks)s.pop();});
    }
    return true;
  }
  function place(q,connector=false){
    const {bx,by,bw,bh,level,drop}=q;
    const lo=level-drop,hi=level+(q.k==="rocker"?3:2),id=q.def.inv||"terminal";
    if(lo<0||bx<0||by<0||bx+bw>width||by+bh>height||(used[id]||0)>=cap(id))return false;
    const hits=new Set(),stacks=[];
    let depth=1;
    for(let x=bx;x<bx+bw;x++)for(let y=by;y<by+bh;y++){
      if(!connector&&x>=hub.bx&&x<hub.bx+hub.bw&&y>=hub.by&&y<hub.by+hub.bh)return false;
      const s=cells[y*width+x];
      let n=1;
      for(const obj of s){
        if(lo<obj.hi&&hi>obj.lo)return false;
        if(obj.q){
          n++;
          // Count centreline intersections only, not touching bounding boxes.
          const p=obj.q;
          if(p.dir===p.next&&q.dir===q.next&&p.dir%2!==q.dir%2&&
             (p.dir%2?p.entry[0]>bx&&p.entry[0]<bx+bw:p.entry[1]>by&&p.entry[1]<by+bh)&&
             (q.dir%2?q.entry[0]>p.bx&&q.entry[0]<p.bx+p.bw:q.entry[1]>p.by&&q.entry[1]<p.by+p.bh))hits.add(p);
        }
      }
      depth=Math.max(depth,n);
      stacks.push(s);
    }
    const before=mark();
    const support=(pt,d)=>pad([pt[0]-1+[1,0,-1,0][d],pt[1]-1+[0,1,0,-1][d]],lo);
    const bearing=q.k==="rocker"?pad([bx+bw/2-1,by+bh/2-1],lo):support(q.entry,q.dir)||(q.def.blk[2]===4&&q.dir===q.next&&pad([bx+bw/2-1,by+bh/2-1],lo))||(q.def.blk[2]===4&&q.dir===q.next&&support(q.exitPt,(q.next+2)%4));
    if(!bearing||(q.k!=="rocker"&&(q.def.blk[2]>=8||q.dir!==q.next&&q.def.blk[2]>=4)&&!support(q.exitPt,(q.next+2)%4))){
      rollback(before);return false;
    }
    q.crossing=hits.size;q.depth=depth;
    for(const s of stacks)s.push({lo,hi,q});
    used[id]=(used[id]||0)+1;
    log.push(()=>{for(const s of stacks)s.pop();if(!--used[id])delete used[id];});
    return true;
  }
  return {place,mark,rollback,pad,towers,used};
}
