import {optimize} from "./selection.js";
import {makeSolver,trial} from "./solver.js";

let solver, index=0, paused=true, timer;
function next(){
  if(paused || index>=solver.entries.length*100) return;
  try {
    const result=trial(solver,index++);
    postMessage({type:"trial",result,index});
    timer=setTimeout(next,0);
  } catch(e) {postMessage({type:"error",message:e.message});}
}
onmessage=async({data})=>{
  try {
    if(data.type==="optimize"){
      const result=await optimize(data.input,progress=>postMessage({type:"progress",progress}));
      postMessage({type:"selection",result});
    } else if(data.type==="init"){
      solver=await makeSolver(data.model);
      postMessage({type:"ready"});
    } else if(data.type==="shot"){
      const result=solver.run(data.inlet,data.speed,0,true);
      postMessage({type:"shot",result});
    } else if(data.type==="batch"){
      clearTimeout(timer);
      index=data.index;
      paused=false;
      next();
    } else if(data.type==="pause"){
      paused=true;
      clearTimeout(timer);
    }
  } catch(e) {postMessage({type:"error",message:e.message});}
};
