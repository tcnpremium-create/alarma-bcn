import React from "react";
import { ArrowRight, ChevronDown, ShieldCheck, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useLeadDrawer } from "@/context/LeadDrawerContext";
import { businessStats } from "@/lib/businessStats";

const SERVICES = [
  {
    id: "cameras",
    title: "Cámaras de seguridad",
    brand: "Hikvision · Dahua",
    image: "/images/camaras-variedad-exterior.webp",
    summary: "Tu espacio, a la vista desde el móvil.",
    description: "Videovigilancia para viviendas, negocios, comunidades y parkings. Elegimos las cámaras y la grabación según tu espacio.",
    path: "/camaras-barcelona",
    link: "Ver cámaras y precios",
    service: "Cámaras de seguridad",
    action: "Presupuesto de cámaras",
  },
  {
    id: "alarms",
    title: "Alarmas Ajax",
    brand: "Seguridad conectada",
    image: "/images/hero-ajax.jpeg",
    summary: "Protección y avisos en tu móvil.",
    description: "Alarmas para casa y negocio. Instalación, configuración y puesta en marcha. Con o sin conexión a central receptora: tú eliges.",
    path: "/alarmas-barcelona",
    link: "Ver alarmas y precios",
    service: "Alarma",
    action: "Presupuesto de alarma",
  },
];

export default function HeroProf() {
  const { openDrawer } = useLeadDrawer();

  return (
    <section className="premium27" aria-labelledby="home-title">
      <div className="wrap27">
        <div className="copy27">
          <div>
            <p className="eyebrow27"><span aria-hidden="true" /> Seguridad para tu día a día</p>
            <h1 id="home-title">Instalación de cámaras y alarmas <span>en Barcelona</span></h1>
          </div>
          <p className="heroIntro27">Para tu casa, tu negocio y tu comunidad. Elige qué quieres proteger; nosotros nos encargamos de la instalación.</p>
        </div>

        <div className="quickServices27" aria-label="Elige tu sistema de seguridad">
          {SERVICES.map(item => (
            <details className="serviceChoice27" key={item.id} name="home-security-services">
              <summary>
                <div className="serviceImage27">
                  <img src={item.image} alt="" width="1024" height="537" fetchPriority={item.id === "cameras" ? "high" : "auto"} decoding="async" />
                  <span>{item.brand}</span>
                </div>
                <div className="serviceLabel27">
                  <div><h2>{item.title}</h2><p>{item.summary}</p></div>
                  <span className="serviceArrow27"><ChevronDown size={20} aria-hidden="true" /></span>
                </div>
                <span className="serviceHint27">Ver opciones <span aria-hidden="true">+</span></span>
              </summary>
              <div className="serviceDetails27">
                <p>{item.description}</p>
                <Link to={item.path}>{item.link} <ArrowRight size={17} aria-hidden="true" /></Link>
                <button type="button" onClick={() => openDrawer(item.service)}>{item.action} <ArrowRight size={17} aria-hidden="true" /></button>
              </div>
            </details>
          ))}
        </div>

        <div className="heroActions27">
          <button type="button" onClick={() => openDrawer()}>Solicitar presupuesto gratis <ArrowRight size={18} aria-hidden="true" /></button>
          <a href="#orientacion">¿Qué sistema necesitas? <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="proof27">
          <span><MapPin size={16} aria-hidden="true" /> Barcelona y área metropolitana</span>
          <span><ShieldCheck size={16} aria-hidden="true" /> Garantía · {businessStats.warrantyYears} años</span>
          <a href={businessStats.mapsUrl}>Ver reseñas en Google <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
