export const pitch=16, rise=19.2, diameter=24.5, floor=6, groove=13;
export const directions=[[1,0],[0,1],[-1,0],[0,-1]];
export const step=1/240;
export const revision="physics-1";

// The analysis centres the raw triangle soup on the nearest stud footprint.
export function printedModel(part) {
  const {w,h,ports}=part.graph;
  const sockets=ports.filter(p=>p.role!=="off").map(p=>({
    dir:p.dir,role:p.role,
    x:p.xy[0]*pitch+(part.dims[0]-w*pitch)/2,
    y:p.xy[1]*pitch+(part.dims[1]-h*pitch)/2,
    z:p.z
  }));
  return {mesh:part.mesh,dims:part.dims,sockets};
}

// Millimetre profile approximated from the printed inlet, open upwards.
export function profile() {
  const section=[[-16,-floor],[16,-floor],[16,rise-floor]];
  for(let i=0;i<=32;i++) {
    const a=i*Math.PI/32;
    section.push([groove*Math.cos(a),groove*(1-Math.sin(a))]);
  }
  section.push([-16,rise-floor]);
  return section;
}
