"use strict";
// Read one printable mesh locally. No extraction to disk and no XML execution.
export async function single3mf(buffer){
 const dv=new DataView(buffer),u16=n=>dv.getUint16(n,true),u32=n=>dv.getUint32(n,true),utf=new TextDecoder();
 let i=buffer.byteLength-22;
 while(i>=0&&i>=buffer.byteLength-65557&&u32(i)!==0x06054b50)i--;
 if(i<0||u32(i)!==0x06054b50)throw Error('Kein lesbares 3MF-Archiv.');
 let offset=u32(i+16),meshes=[],total=0;
 for(let n=0;n<u16(i+10);n++){
  if(u32(offset)!==0x02014b50)throw Error('Archivverzeichnis nicht lesbar.');
  let name=utf.decode(new Uint8Array(buffer,offset+46,u16(offset+28))),start=u32(offset+42),method=u16(offset+10),len=u32(offset+20);
  offset+=46+u16(offset+28)+u16(offset+30)+u16(offset+32);
  if(!/\.model$/i.test(name))continue;
  const pos=start+30+u16(start+26)+u16(start+28);
  let stream=new Blob([buffer.slice(pos,pos+len)]).stream();
  if(method===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
  else if(method!==0)throw Error('Kompression nicht unterstützt.');
  let reader=stream.getReader(),chunks=[];
  while(true){
   let {value,done}=await reader.read();if(done)break;
   total+=value.length;if(total>60e6){await reader.cancel();throw Error('3MF größer als 60 MB entpackt.')}
   chunks.push(value)
  }
  let xml=await new Blob(chunks).text();
  if(/<model\b[^>]*\bunit=["'](?!millimeter)/i.test(xml))throw Error('3MF muss Millimeter verwenden.');
  for(let m of xml.matchAll(/\btransform=["']([^"']+)/g)){
   const a=m[1].trim().split(/\s+/).map(Number);
   if(a.slice(0,9).join()!=='1,0,0,0,1,0,0,0,1')throw Error('Bitte ohne Drehung oder Skalierung als STL exportieren.');
  }
  for(let m of xml.matchAll(/<mesh\b[^>]*>([\s\S]*?)<\/mesh>/gi))meshes.push(m[1]);
 }
 if(meshes.length!==1)throw Error('Bitte ein einzelnes Netz als STL oder 3MF wählen.');
 const points=[],v=[];
 function read(tag,key){let m=tag.match(new RegExp('\\b'+key+'\\s*=\\s*["\']([^"\']+)'));return m?Number(m[1]):NaN}
 for(let m of meshes[0].matchAll(/<vertex\s[^>]*>/g))for(let k of ['x','y','z'])points.push(read(m[0],k));
 for(let m of meshes[0].matchAll(/<triangle\s[^>]*>/g)){
  if(v.length>=5400000)throw Error('Mehr als 600.000 Dreiecke.');
  for(let k of ['v1','v2','v3']){
   let j=3*read(m[0],k);v.push(points[j],points[j+1],points[j+2])
  }
 }
 return v
}
