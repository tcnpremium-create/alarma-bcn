import React, { useState } from "react";
import { ArrowDown, ArrowUpRight, Camera, ShieldCheck, Smartphone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { businessStats } from "@/lib/businessStats";
import "./heroExperience27.css";

const SYSTEMS = [
  { id: "cameras", number: "01", title: "Cámaras de seguridad", short: "Cámaras CCTV", caption: "Ve lo que ocurre", icon: Camera, anchor: "#camaras-kits", path: "/camaras-barcelona", description: "Consulta tus cámaras desde el móvil y revisa las grabaciones. Diseñamos la cobertura para tu vivienda, negocio, comunidad o parking.", link: "Explorar cámaras", kits: "Ver los kits de cámaras" },
  { id: "alarms", number: "02", title: "Alarmas Ajax", short: "Alarmas Ajax", caption: "Recibe los avisos", icon: ShieldCheck, anchor: "#alarmas-kits", path: "/alarmas-barcelona", description: "Detectores, avisos y control desde la app. Preparamos la configuración para tu espacio, con o sin conexión a central receptora.", link: "Explorar alarmas", kits: "Ver los kits de alarmas" },
];

export default function HeroProf({ onSelectService }) {
  const [active, setActive] = useState("cameras");
  const cameras = active === "cameras";
  return (
    <section className="premium27 heroStage27" aria-labelledby="home-title" data-visual={active}>
      <div className="heroAmbient27" aria-hidden="true" />
      <div className="wrap27 heroGrid27">
        <div className="heroCopy27">
          <p className="heroEyebrow27"><span aria-hidden="true" /> Instalación profesional</p>
          <h1 id="home-title">Cámaras y alarmas <span>en Barcelona.</span></h1>
          <p className="heroIntro27">Tu espacio, bajo control. Diseñamos e instalamos la seguridad que necesitas.</p>
        </div>
        <div className="heroVisual27" aria-hidden="true">
          <img key={active} className="heroOptics27" src={cameras ? "/images/pts-optics-2027.webp" : "/images/hero-ajax.jpeg"} alt="" width="1672" height="941" fetchPriority="high" decoding="async" />
          <div className="heroVisualFrame27"><span>{cameras ? "01 / CCTV" : "02 / AJAX"}</span></div>
          <span key={"glint-" + active} className="heroGlint27" />
          <div className="heroVisualLabel27"><span /> {cameras ? "Óptica. Precisión. Control." : "Detección. Avisos. Control."}</div>
          <span className="heroVisualNote27">{cameras ? "Composición visual" : "Ecosistema Ajax"}</span>
        </div>
        <div className="heroSystems27" aria-label="Explora tu sistema de seguridad">
          {SYSTEMS.map(({ icon: Icon, ...item }) => (
            <details className="heroSystem27" key={item.id} name="home-security-services" onToggle={event => {
              if (event.currentTarget.open) {
                setActive(item.id);
                onSelectService?.(item.id === "cameras" ? "Cámaras de seguridad" : "Alarma");
              }
            }}>
              <summary aria-label={item.title}>
                <span className="heroSystemTop27"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /><span>{item.number}</span></span>
                <h2>{item.short}</h2>
                <span className="heroSystemCaption27">Kits y opciones<ArrowDown size={17} aria-hidden="true" /></span>
              </summary>
              <div className="heroSystemDetails27">
                <p>{item.description}</p>
                <a href={item.anchor}>{item.kits}<ArrowDown size={16} aria-hidden="true" /></a>
                <Link to={item.path}>{item.link}<ArrowUpRight size={16} aria-hidden="true" /></Link>
              </div>
            </details>
          ))}
        </div>
      </div>
      <div className="wrap27 heroTrust27">
        <span><MapPin size={15} aria-hidden="true" /> Barcelona y área metropolitana</span>
        <span><Smartphone size={15} aria-hidden="true" /> Configuración y puesta en marcha</span>
        <a href={businessStats.mapsUrl}>Opiniones de clientes<ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
