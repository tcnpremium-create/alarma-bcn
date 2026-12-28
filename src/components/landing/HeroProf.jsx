import React, { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useLeadDrawer } from "@/context/LeadDrawerContext";
import { businessStats } from "@/lib/businessStats";

const SLIDES = [
  {
    img: "/images/camaras-variedad-exterior.webp",
    pos: "center center",
    badge: "Cámaras de seguridad",
    h1a: "Instalación de Alarmas y Cámaras",
    h1b: "en Barcelona",
    sub: "Cámaras Hikvision y Dahua, alarmas Ajax. Para viviendas, negocios y comunidades.",
  },
  {
    img: "/images/hero-intruder.jpeg",
    pos: "65% center",
    badge: "Barcelona y área metropolitana",
    h1a: "Alarmas y cámaras",
    h1b: "sin cuotas mensuales",
    sub: "Instalamos alarmas Ajax y cámaras con aviso directo a tu móvil. Sin permanencia y sin cuotas por el sistema.",
  },
  {
    img: "/images/hero-ajax.jpeg",
    pos: "center center",
    badge: "Alarmas Ajax",
    h1a: "Alarmas para casa y negocio",
    h1b: "en Barcelona",
    sub: "Instalamos y configuramos tu alarma Ajax. Cuando salta, te avisa al móvil. Con o sin conexión a central receptora: lo eliges tú.",
  },
];

export default function HeroProf() {
  const { openDrawer } = useLeadDrawer();
  const [active,setActive]=useState(0);
  const slide=SLIDES[active];
  return <section className="premium27">
    <div className="wrap27 lead27">
      <div className="copy27">
        <small>Premium Tech Security</small>
        <h1>{SLIDES[0].h1a} <span>{SLIDES[0].h1b}</span></h1>
        <p>{SLIDES[0].sub}</p>
        <div className="quickServices27">
          {[
            ["Cámaras CCTV","/images/camaras-variedad-exterior.webp","/camaras-barcelona","/camaras-sabadell"],
            ["Alarmas Ajax","/images/hero-ajax.jpeg","/alarmas-barcelona","/alarmas-sabadell"]
          ].map(([label,img,barcelona,sabadell])=><details key={label}>
            <summary><img src={img} alt="" width="240" height="100"/><span>{label}<ChevronDown size={16}/></span></summary>
            <div><Link to={barcelona}>Barcelona</Link><Link to={sabadell}>Sabadell</Link></div>
          </details>)}
        </div>
        <div className="actions27"><button type="button" onClick={()=>openDrawer()}>Solicitar presupuesto gratis <ArrowRight size={17}/></button></div>
        <div className="links27"><a href="#orientacion">Ver todas las soluciones ↓</a></div>
      </div>
      <div className="media27">
        <img src={slide.img} alt="" style={{objectPosition:slide.pos}} fetchPriority="high"/>
        <div aria-hidden="true" className="radar27"><i/></div>
        <div className="caption27">
          <strong aria-live="polite">{slide.badge}</strong>
          {SLIDES.map((s,i)=><button type="button" key={s.img} aria-label={s.badge} aria-pressed={i===active} onClick={()=>setActive(i)}>0{i+1}</button>)}
        </div>
      </div>
    </div>
    <div className="wrap27 proof27">
      <span>Instalamos en Barcelona y área metropolitana, normalmente en 24-48h.</span>
      <span>Garantía · {businessStats.warrantyYears} años</span>
      <a href="https://share.google/trjJFOqRhcldWdEbg">★ {businessStats.googleRating} · Reseñas en Google ↗</a>
    </div>
    <details className="wrap27 more27"><summary>Sin permanencia · Presupuesto gratuito · Barcelona y Catalunya</summary>
      {SLIDES.slice(1).map(s=><p key={s.img}><b>{s.h1a} {s.h1b}.</b> {s.sub}</p>)}
    </details>
  </section>
}
