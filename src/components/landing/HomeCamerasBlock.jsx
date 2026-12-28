import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Check, ChevronDown, Cpu, Moon, HardDrive, Smartphone } from "lucide-react";
import { CAMERA_KITS, PRICE_DISCLAIMER } from "@/data/cameraKits";
import "./homeServices27.css";

const BENEFITS = [
  { Icon: Cpu, text: "IA: detecta personas y vehículos" },
  { Icon: Moon, text: "Visión nocturna en color" },
  { Icon: HardDrive, text: "Grabación local, sin nube obligatoria" },
  { Icon: Smartphone, text: "Acceso remoto desde el móvil" },
];

export default function HomeCamerasBlock({ onOpenModal }) {
  const [open, setOpen] = useState(null);

  return (
    <section className="homeService27 homeService27--cameras" aria-labelledby="home-cameras-title">
      <div className="homeService27-wrap">
        <div className="homeService27-grid">
          <div className="homeService27-intro">
            <p className="homeService27-eyebrow">Cámaras de seguridad · Barcelona</p>
            <h2 id="home-cameras-title">Cámaras de seguridad instaladas a medida</h2>
            <p className="homeService27-description">
              Detectan personas y vehículos en tiempo real, ven de noche en color y graban sin depender de la nube. Instalación certificada, sin cuotas mensuales.
            </p>
            <div className="homeService27-photo">
              <img src="/images/camaras-vivienda-exterior-piscina.jpg" alt="Vivienda protegida con varios modelos de cámaras de seguridad Hikvision y Dahua" width="1024" height="537" loading="lazy" decoding="async" />
              <img className="homeService27-photoDetail" src="/images/camaras-variedad-modelos-interior.jpg" alt="Variedad de modelos de cámara: domo, bala y antivandálica" width="588" height="267" loading="lazy" decoding="async" />
            </div>
            <ul className="homeService27-benefits">
              {BENEFITS.map(({ Icon, text }) => <li key={text}><Icon size={18} aria-hidden="true" /><span>{text}</span></li>)}
            </ul>
            <div className="homeService27-actions">
              <a className="homeService27-button" href="#camaras-kits">Ver kits y precios <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="homeService27-button homeService27-button--secondary" href="tel:+34638109947">Llamar ahora</a>
            </div>
          </div>
          <div id="camaras-kits" className="homeService27-kits" aria-labelledby="home-cameras-kits-title">
            <div className="homeService27-kitsHeading">
              <h3 id="home-cameras-kits-title">Kits de videovigilancia</h3>
              <p>Compara precios y despliega qué incluye cada kit.</p>
            </div>
            {CAMERA_KITS.map((kit) => {
              const isOpen = open === kit.id;
              const headingId = "home-camera-heading-" + kit.id;
              const panelId = "home-camera-panel-" + kit.id;
              return (
                <div key={kit.id} className={"homeService27-kit" + (kit.highlight ? " homeService27-kit--highlight" : "")}>
                  <h4 className="homeService27-kitHeading">
                    <button id={headingId} type="button" className="homeService27-kitToggle" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : kit.id)}>
                      <span className="homeService27-kitCopy">
                        <span className="homeService27-badge">{kit.badge}</span>
                        <span className="homeService27-kitTitle">{kit.title}</span>
                        <span className="homeService27-kitSubtitle">{kit.cameras}</span>
                        <span className="homeService27-kitDescription">{kit.description}</span>
                      </span>
                      <span className="homeService27-price">
                        {kit.isFrom && <span className="homeService27-from">Desde</span>}
                        <strong>{kit.price} €</strong><span>+ IVA</span>
                        <ChevronDown size={20} aria-hidden="true" />
                      </span>
                    </button>
                  </h4>
                  <div id={panelId} className="homeService27-panel" hidden={!isOpen} role="region" aria-labelledby={headingId}>
                    <p className="homeService27-includes">Incluye en la instalación:</p>
                    <ul className="homeService27-items">
                      {kit.items.map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}
                    </ul>
                    {kit.storageNote && <p className="homeService27-note">{kit.storageNote}</p>}
                    <button type="button" className="homeService27-button" onClick={() => onOpenModal?.(kit.title)}>
                      {kit.ctaLabel || "Solicitar presupuesto"} <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
            <p className="homeService27-note homeService27-priceNote">{PRICE_DISCLAIMER}</p>
            <Link className="homeService27-serviceLink" to="/camaras-barcelona">
              Instalación de cámaras de seguridad en Barcelona: precios y proceso <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <p className="homeService27-related">
          ¿Dónde necesitas cámaras de vigilancia? Para un comercio, consulta cómo planificamos la{" "}
          <Link to="/BlogArticle/videovigilancia-empresas-barcelona">videovigilancia para empresas en Barcelona</Link>.
          {" "}Si compartes el acceso al edificio, revisa las opciones de{" "}
          <Link to="/BlogArticle/alarmas-comunidades-vecinos">seguridad para comunidades de vecinos</Link>.
        </p>
      </div>
    </section>
  );
}
