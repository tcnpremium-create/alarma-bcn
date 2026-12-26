import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useLeadDrawer } from "@/context/LeadDrawerContext";
import { getServiceForPath } from "@/lib/serviceByPath";

const services = [
  ["Alarmas Ajax","Detectar intrusiones","/alarmas-barcelona","ajax/kit-inicio.webp"],
  ["Cámaras CCTV","Vigilar el espacio","/camaras-barcelona","camaras-variedad-exterior.webp"],
  ["Videoporteros","Ver quién llama","/videoporteros","videoportero.webp"],
  ["Control de accesos","Gestionar entradas","/control-accesos","control-accesos-biometrico.webp"]
];
const groups = {Vivienda:[0,2,1], Empresa:[1,0,3,2], Comunidad:[2,3,1], Parking:[1,3,0]};

export default function Guide27(){
  const [place,setPlace]=useState("Vivienda");
  const [need,setNeed]=useState(0);
  const {openDrawer}=useLeadDrawer();
  const [title,,path]=services[need];
  return <section className="guide27" id="orientacion" aria-labelledby="guide-title">
    <div className="wrap27">
      <small>Soluciones de seguridad</small>
      <h2 id="guide-title">¿Qué quieres proteger?</h2>
      <div className="steps27">
        <fieldset><legend>01 · Espacio</legend>
          {Object.keys(groups).map(key=><button type="button" aria-pressed={place===key} key={key}
            onClick={()=>{setPlace(key);setNeed(groups[key][0])}}>{key}</button>)}
        </fieldset>
        <fieldset><legend>02 · Necesidad</legend>
          {groups[place].map(i=><button type="button" aria-pressed={need===i} key={i}
            onClick={()=>setNeed(i)}>{services[i][1]}</button>)}
        </fieldset>
        <div className="result27"><small>03 · Zona y contacto</small>
          <strong aria-live="polite">{title} · {place.toLowerCase()}</strong>
          <p>Indica tu localidad y tus datos en el formulario. Tú decides si enviarlo.</p>
          <button type="button" onClick={()=>openDrawer(getServiceForPath(path))}>Pedir presupuesto <ArrowRight size={17}/></button>
        </div>
      </div>
      <div className="cards27">{services.map(([label,action,url,img],i)=>
        <Link key={url} to={url} className={need===i?"picked":""}>
          <img loading="lazy" decoding="async" src={"/images/"+img} alt="" width="360" height="200"/>
          <span>{label} <ArrowUpRight size={20}/></span><em>{action}</em>
        </Link>)}</div>
    </div>
  </section>
}
