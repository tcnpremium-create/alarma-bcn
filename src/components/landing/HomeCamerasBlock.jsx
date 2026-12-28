import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Camera, HardDrive, Smartphone } from "lucide-react";
import { CAMERA_KITS, PRICE_DISCLAIMER } from "@/data/cameraKits";
import "./homeServices27.css";

export default function HomeCamerasBlock({ onOpenModal }) {
  const [open, setOpen] = useState(null);

  return (
    <section className="homeService27 homeService27--cameras" aria-labelledby="home-cameras-title">
      <div className="homeService27-wrap">
        <div className="homeService27-grid">
          <div className="homeService27-intro">
            <p className="homeService27-eyebrow"><span>01</span> Videovigilancia</p>
            <h2 id="home-cameras-title">Cámaras de seguridad.<br /><span>Todo, más a la vista.</span></h2>
            <p className="homeService27-description">Para tu vivienda, negocio, comunidad o parking. Diseñamos la cobertura, la grabación y el acceso desde el móvil según tu espacio.</p>
            <div className="homeService27-photo">
              <img src="/images/camaras-vivienda-exterior-piscina.jpg" alt="Modelos de cámaras de seguridad para instalaciones exteriores" width="1024" height="537" loading="lazy" decoding="async" />
              <span className="homeService27-photoLabel">CCTV · HIKVISION / DAHUA</span>
            </div>
            <ul className="homeService27-system" aria-label="Cómo funciona la videovigilancia">
              <li><Camera size={19} aria-hidden="true" /><span>Cámaras</span></li>
              <li><HardDrive size={19} aria-hidden="true" /><span>Grabación local</span></li>
              <li><Smartphone size={19} aria-hidden="true" /><span>Tu móvil</span></li>
            </ul>
            <Link className="homeService27-serviceLink" to="/camaras-barcelona">Cámaras en Barcelona: instalación y opciones <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>

          <div id="camaras-kits" className="homeService27-kits" aria-labelledby="home-cameras-kits-title">
            <div className="homeService27-kitsHeading"><h3 id="home-cameras-kits-title">Encuentra tu configuración</h3><p>Abre cada kit para ver equipos y condiciones.</p></div>
            {CAMERA_KITS.map((kit) => {
              const isOpen = open === kit.id;
              const headingId = "home-camera-heading-" + kit.id;
              const panelId = "home-camera-panel-" + kit.id;
              return (
                <div key={kit.id} className={"homeService27-kit" + (kit.highlight ? " homeService27-kit--highlight" : "")}>
                  <h4 className="homeService27-kitHeading">
                    <button id={headingId} type="button" className="homeService27-kitToggle" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : kit.id)}>
                      <span className="homeService27-kitCopy">
                        {kit.highlight && <span className="homeService27-badge">Recomendado</span>}
                        <span className="homeService27-kitTitle">{kit.title}</span>
                        <span className="homeService27-kitSubtitle">{kit.cameras}</span>
                      </span>
                      <span className="homeService27-price"><span className="homeService27-from">{kit.isFrom ? "Desde" : "Precio del kit"}</span><strong>{kit.price} €</strong><span>+ IVA</span></span>
                      <ChevronDown className="homeService27-chevron" size={19} aria-hidden="true" />
                    </button>
                  </h4>
                  <div id={panelId} className="homeService27-panel" hidden={!isOpen} role="region" aria-labelledby={headingId}>
                    <p className="homeService27-includes">{kit.description}</p>
                    <ul className="homeService27-items">{kit.items.map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul>
                    {kit.storageNote && <p className="homeService27-note">{kit.storageNote}</p>}
                    <button type="button" className="homeService27-button" onClick={() => onOpenModal?.(kit.title)}>Elegir este kit <ArrowRight size={17} aria-hidden="true" /></button>
                  </div>
                </div>
              );
            })}
            <p className="homeService27-note homeService27-priceNote">Para los kits «Desde»: {PRICE_DISCLAIMER}</p>
            <div className="homeService27-related">
              <Link to="/BlogArticle/videovigilancia-empresas-barcelona">Videovigilancia para empresas <ArrowRight size={15} aria-hidden="true" /></Link>
              <Link to="/BlogArticle/alarmas-comunidades-vecinos">Seguridad para comunidades <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
