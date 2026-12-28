import GraphicsBoundary from "../GraphicsBoundary";
import React,{useEffect,useRef} from "react";
import * as T from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {diameter,directions,step} from "./units";

function WebGLViewer({model,inlet,trace,motion,playing,rate,reset,onFinish,failed}){
  const host=useRef(null), state=useRef({});
  useEffect(()=>{
    const el=host.current;
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.1,10000);
    const renderer=new T.WebGLRenderer({antialias:true});
    renderer.setPixelRatio(Math.min(2,devicePixelRatio));
    renderer.setClearColor(0xf1f5f9);
    el.appendChild(renderer.domElement);
    const controls=new OrbitControls(camera,renderer.domElement);
    camera.up.set(0,0,1);
    controls.screenSpacePanning=false;
    controls.enablePan=!!model.groups;
    const [w,h,z]=model.dims,span=Math.hypot(w,h,z);
    const focus=new T.Vector3(w/2,h/2,z/2);
    controls.target.copy(focus);
    camera.position.copy(focus).add(new T.Vector3(.55,-1.05,1.14).multiplyScalar(span));
    controls.update();
    const light=new T.DirectionalLight(0xfff7ea,2.1);
    light.position.set(-2,-4,8);
    scene.add(light,new T.HemisphereLight(0xffffff,0xacc4ed,1.9));
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.BufferAttribute(model.mesh,3));
    geometry.computeVertexNormals();
    const materials=(model.groups||[{color:0x7351ca}]).map(({color,start,count},i)=>{
      if(model.groups&&!model.devices?.some(d=>d.index===i)) geometry.addGroup(start,count,i);
      return new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.65});
    });
    const body=new T.Mesh(geometry,model.groups?materials:materials[0]);
    scene.add(body);
    // Keep articulated parts separate from the large static print mesh.
    const moving=[],updates=[];
    let tray=0,fork=0;
    for(const d of model.devices||[]){
      const make=(raw,pivot)=>{
        const geom=new T.BufferGeometry();
        geom.setAttribute("position",new T.BufferAttribute(raw.map((v,i)=>v-pivot[i%3]),3));
        geom.computeVertexNormals();
        const obj=new T.Mesh(geom,materials[d.index]);
        obj.position.fromArray(pivot);
        scene.add(obj);moving.push(obj);return obj;
      };
      if(d.kind==="rocker"){
        const obj=make(d.mesh,d.pivot),axis=new T.Vector3(d.axis.x,d.axis.y,0),j=tray++;
        updates.push((motion,frame)=>obj.setRotationFromAxisAngle(axis,motion?.angles[j]?.[frame]||0));
      }else{
        const j=fork++,pivot=[d.x,d.y,d.sides[0][2]-8];
        const pair=d.sides.map(raw=>make(raw,pivot));
        const axis=new T.Vector3(d.a,d.b,0);
        updates.push((motion,frame)=>{
          const event=motion?.changes.find(e=>e.index===d.index&&e.frame<=frame);
          const f=event?Math.min(1,(frame-event.frame)*step/.12):0;
          const right=f>=.5?event.right:(motion?.initial[j]??d.right);
          pair[0].visible=!right;pair[1].visible=right;
          pair[Number(right)].setRotationFromAxisAngle(axis,(right?1:-1)*.4*Math.sin(Math.PI*f));
        });
      }
    }
    const pose=(motion,frame)=>updates.forEach(update=>update(motion,frame));
    pose(null,0);
    let supports;
    if(model.supports){
      supports=new T.InstancedMesh(new T.BoxGeometry(1,1,1),
        new T.MeshStandardMaterial({color:0xe2e8f0}),model.supports.length);
      model.supports.forEach((b,i)=>supports.setMatrixAt(i,
        new T.Matrix4().makeScale(b.w-.5,b.h-.5,b.d-.5).setPosition(b.x,b.y,b.z)));
      scene.add(supports);
    }
    const ball=new T.Mesh(new T.SphereGeometry(diameter/2,36,24),
      new T.MeshStandardMaterial({color:0xffae00,emissive:0x793300,roughness:.3}));
    scene.add(ball);
    const labels=[];
    let ins=0,outs=0;
    for(const s of model.sockets){
      const label=document.createElement("span");
      const entry=s.role==="in";
      label.textContent=entry?(model.groups?"S":"E")+(++ins):(model.groups?"Z":"A")+(++outs);
      label.className="absolute pointer-events-none rounded-full text-white font-bold text-xs px-2 py-1";
      label.style.background=entry?"#065f46":"#1d4ed8";
      el.appendChild(label);
      const [a,b]=directions[s.dir];
      labels.push([label,new T.Vector3(s.x+a*14,s.y+b*14,s.z+10)]);
    }
    function draw(){
      renderer.render(scene,camera);
      for(const [label,p] of labels){
        const q=p.clone().project(camera);
        label.style.left=(q.x+1)*50+"%";
        label.style.top=(1-q.y)*50+"%";
        label.style.transform="translate(-50%,-50%)";
      }
    }
    controls.addEventListener("change",draw);
    const resize=new ResizeObserver(()=>{
      if(!el.clientWidth||!el.clientHeight)return;
      renderer.setSize(el.clientWidth,el.clientHeight);
      camera.aspect=el.clientWidth/el.clientHeight;
      camera.updateProjectionMatrix(); draw();
    });
    resize.observe(el);
    state.current={ball,draw,materials,pose,frame:0};
    return ()=>{
      resize.disconnect();controls.dispose();renderer.dispose();
      moving.forEach(o=>o.geometry.dispose());
      geometry.dispose();materials.forEach(m=>m.dispose());ball.material.dispose();ball.geometry.dispose();
      if(supports){supports.dispose();supports.geometry.dispose();supports.material.dispose();}
      el.replaceChildren();
    };
  },[model]);
  useEffect(()=>{
    const s=state.current;
    s.frame=0;s.pose(motion,0);
    s.materials.forEach((m,i)=>m.emissive.setHex(i===failed?0xb91c1c:0));
    const socket=model.sockets.filter(q=>q.role==="in")[inlet];
    if(trace?.length) s.ball.position.fromArray(trace);
    else s.ball.position.set(socket.x,socket.y,socket.z+diameter/2);
    s.draw();
  },[trace,model,reset,inlet,failed]);
  useEffect(()=>{
    if(!playing||!trace?.length)return;
    const s=state.current;
    let last=performance.now(),raf;
    function frame(t){
      s.frame+=Math.min(.08,(t-last)/1000)*rate/step;
      last=t;
      const i=Math.min(Math.floor(s.frame),trace.length/3-1);
      s.ball.position.fromArray(trace,i*3);s.pose(motion,i);
      s.draw();
      if(i*3+3<trace.length) raf=requestAnimationFrame(frame);
      else onFinish();
    }
    raf=requestAnimationFrame(frame);
    return ()=>cancelAnimationFrame(raf);
  },[playing,rate,trace,reset,model,onFinish]);
  return <div ref={host} className="relative overflow-hidden rounded-xl w-full" style={{height:"clamp(280px,44vh,540px)"}}/>;
}

export default function Viewer(props){
  return <GraphicsBoundary fallback={<p>Die Berechnung und die Ergebnistabelle funktionieren auch ohne Wiedergabe.</p>}>
    <WebGLViewer {...props}/>
  </GraphicsBoundary>;
}
