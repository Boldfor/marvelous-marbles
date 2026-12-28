const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
const move=([x,y],d,n)=>[x+dirs[d][0]*n,y+dirs[d][1]*n];
const rev=d=>(d+2)%4;

export function segment(k,d,pos,dir,z,arm){
  const n=d.blk[2],turn=d.exit?.[2]||0;
  const next=(dir+turn)%4;
  const end=turn?move(move(pos,dir,n-1),next,n-1):move(pos,dir,n);
  const mid=turn?move(move(pos,dir,n/2),next,n/2-1):move(pos,dir,n/2);
  const bw=turn||dir%2===0?n:2,bh=turn||dir%2?n:2;
  const {inlet,outlet}=arm;
  const entry=inlet?end:pos,exitPt=inlet?pos:end;
  const forward=inlet?rev(next):dir,after=inlet?rev(dir):next;
  const right=after===(forward+1)%4;
  const a0=forward*90+(right?-90:90);
  const path=turn?[{arc:{c:move(entry,after,n-1),r:n-1,a0,a1:forward*90}}]:[{line:[entry,exitPt]}];
  const [ox,oy]=move(entry,(forward+3)%4,1);
  const code=inlet&&turn?k.slice(0,-1)+(right?"r":"l"):k;
  return {k:code,dir:forward,next:after,entry,exitPt,path,ox,oy,bx:mid[0]-bw/2,by:mid[1]-bh/2,bw,bh,
    level:z+(inlet?d.drop:0),drop:d.drop,len:d.len,inlet,outlet,
    label:inlet?"Einlauf "+inlet:"Auslauf "+outlet};
}

// Prefer separated 2×2 areas with bottom vertices in all four studs.
// These are bearing suggestions, not a reconstruction of stud sockets.
export function baseSupports(hub){
  const {mesh,offset}=hub.def;
  const {bw:w,bh:h}=hub;
  const contacts=new Set();
  for(let i=0;i<mesh.length;i+=3){
    if(mesh[i+2]>1)continue;
    const x=Math.floor(mesh[i]/16+offset[0]),y=Math.floor(mesh[i+1]/16+offset[1]);
    if(x>=0&&x<w&&y>=0&&y<h)contacts.add(y*w+x);
  }
  const options=[];
  for(let y=1;y<=h-3;y++)for(let x=1;x<=w-3;x++){
    if([0,1,w,w+1].every(d=>contacts.has(y*w+x+d)))options.push([x,y]);
  }
  const chosen=[];
  while(chosen.length<4&&options.length){
    const distance=([x,y])=>Math.min(...(chosen.length?chosen:[[w/2-1,h/2-1]]).map(([a,b])=>(x-a)**2+(y-b)**2));
    options.sort((a,b)=>distance(b)-distance(a));
    const cell=options.shift();
    if(chosen.every(([x,y])=>Math.abs(x-cell[0])>=2||Math.abs(y-cell[1])>=2))chosen.push(cell);
  }
  return chosen.map(([x,y])=>[hub.bx+x,hub.by+y]);
}
