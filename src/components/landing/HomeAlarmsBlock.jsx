import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Radio, Bell, Smartphone } from "lucide-react";
import { ALARM_KITS } from "@/data/alarmKits";
import { PRICE_DISCLAIMER } from "@/data/cameraKits";
import "./homeServices27.css";

export default function HomeAlarmsBlock({ onOpenModal }) {
  const [open, setOpen] = useState(null);

  return (
    <section className="homeService27 homeService27--alarms" aria-labelledby="home-alarms-title">
      <div className="homeService27-wrap">
        <div className="homeService27-grid">
          <div className="homeService27-intro">
            <p className="homeService27-eyebrow"><span>02</span> Alarmas Ajax</p>
            <h2 id="home-alarms-title">Protección conectada.<br /><span>Control desde tu móvil.</span></h2>
            <p className="homeService27-description">Detectores, central y avisos en un mismo sistema. Instalamos y configuramos tu alarma Ajax, con conexión a central receptora opcional.</p>
            <div className="homeService27-photo homeService27-photo--alarm">
              <img src="/images/ajax-hero-dispositivos.jpeg" alt="Dispositivos del sistema de alarma Ajax" width="1024" height="537" loading="lazy" decoding="async" />
              <span className="homeService27-photoLabel">AJAX · SEGURIDAD CONECTADA</span>
            </div>
            <ul className="homeService27-system" aria-label="Elementos del sistema de alarma">
              <li><Radio size={19} aria-hidden="true" /><span>Detectores</span></li>
              <li><Bell size={19} aria-hidden="true" /><span>Central Ajax</span></li>
              <li><Smartphone size={19} aria-hidden="true" /><span>Tu móvil</span></li>
            </ul>
            <Link className="homeService27-serviceLink" to="/alarmas-barcelona">Alarmas Ajax para casa y negocio en Barcelona <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>

          <div id="alarmas-kits" className="homeService27-kits" aria-labelledby="home-alarms-kits-title">
            <div className="homeService27-kitsHeading"><h3 id="home-alarms-kits-title">Un sistema que se adapta a ti</h3><p>Consulta la configuración de cada kit.</p></div>
            {ALARM_KITS.map((kit) => {
              const isOpen = open === kit.id;
              const headingId = "home-alarm-heading-" + kit.id;
              const panelId = "home-alarm-panel-" + kit.id;
              return (
                <div key={kit.id} className={"homeService27-kit" + (kit.highlight ? " homeService27-kit--highlight" : "")}>
                  <h4 className="homeService27-kitHeading">
                    <button id={headingId} type="button" className="homeService27-kitToggle" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : kit.id)}>
                      <span className="homeService27-kitCopy">
                        {kit.highlight && <span className="homeService27-badge">Recomendado</span>}
                        <span className="homeService27-kitTitle">{kit.title}</span>
                        <span className="homeService27-kitSubtitle">{kit.subtitle}</span>
                      </span>
                      <span className="homeService27-price"><span className="homeService27-from">{kit.isFrom ? "Desde" : "Precio del kit"}</span><strong>{kit.price} €</strong>{kit.ivaNote && <span>+ IVA</span>}</span>
                      <ChevronDown className="homeService27-chevron" size={19} aria-hidden="true" />
                    </button>
                  </h4>
                  <div id={panelId} className="homeService27-panel" hidden={!isOpen} role="region" aria-labelledby={headingId}>
                    <ul className="homeService27-items">{kit.items.map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul>
                    <p className="homeService27-tech">{kit.tech}</p>
                    {kit.expandNote?.map((note) => <p key={note} className="homeService27-note">{note}</p>)}
                    <button type="button" className="homeService27-button" onClick={() => onOpenModal?.(kit.title)}>Elegir este kit <ArrowRight size={17} aria-hidden="true" /></button>
                  </div>
                </div>
              );
            })}
            <p className="homeService27-note homeService27-priceNote">Para los kits «Desde»: {PRICE_DISCLAIMER}</p>
            <div className="homeService27-related">
              <Link to="/BlogArticle/consejos-elegir-alarma-perfecta">Cómo elegir tu alarma <ArrowRight size={15} aria-hidden="true" /></Link>
              <Link to="/Calculadora">Calculadora de instalación <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
