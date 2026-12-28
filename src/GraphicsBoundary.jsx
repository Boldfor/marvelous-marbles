import React from "react";

// A missing or lost graphics context must never unmount the generator.
export default class GraphicsBoundary extends React.Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  lost=()=>this.setState({failed:true});
  componentDidMount(){this.host.addEventListener("webglcontextlost",this.lost,true);}
  componentWillUnmount(){this.host.removeEventListener("webglcontextlost",this.lost,true);}
  render(){
    return <div ref={el=>{this.host=el;}}>
      {this.state.failed?<div className="rounded-xl bg-slate-100 p-3 text-sm">
        {this.props.fallback}
        <p className="mt-2">Die 3D-Ansicht ist nicht verfügbar. Der Generator bleibt bedienbar.{" "}
          <button className="underline text-sky-800" onClick={()=>this.setState({failed:false})}>3D erneut versuchen</button>
        </p>
      </div>:this.props.children}
    </div>;
  }
}
