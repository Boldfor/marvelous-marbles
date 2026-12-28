import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

class Startup extends React.Component {
  state={failed:false,temporary:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){
    const {failed,temporary}=this.state;
    if(failed)return <main role="alert" className="p-6 max-w-xl mx-auto">
      <h1 className="text-xl font-bold">Der Generator konnte nicht starten.</h1>
      <p className="my-3">Lade die Seite erneut oder teste den Generator ohne deine gespeicherten Einstellungen.</p>
      <button className="underline mr-4" onClick={()=>location.reload()}>Neu laden</button>
      {!temporary&&<button className="underline" onClick={()=>this.setState({failed:false,temporary:true})}>Temporär starten</button>}
    </main>;
    return <>
      {temporary&&<p className="p-3 bg-amber-100">Temporäre Sitzung. Einstellungen werden nicht gespeichert. Lade die Seite neu, um deinen bisherigen Bestand zu öffnen.</p>}
      <App temporary={temporary}/>
    </>;
  }
}

createRoot(document.getElementById("root")).render(<Startup/>);
