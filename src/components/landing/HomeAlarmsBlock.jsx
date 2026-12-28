import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { ALARM_KITS } from "@/data/alarmKits";
import "./homeServices27.css";

const KEY_FACTS = [
  "Ecosistema Ajax", "Grado 2 certificado", "Anti-inhibición de señal",
  "Con o sin central receptora: tú eliges", "App de control 24/7", "Sin cuotas ni permanencia",
];

export default function HomeAlarmsBlock({ onOpenModal }) {
  const [open, setOpen] = useState(null);

  return (
    <section className="homeService27 homeService27--alarms" aria-labelledby="home-alarms-title">
      <div className="homeService27-wrap">
        <div className="homeService27-grid">
          <div className="homeService27-intro">
            <p className="homeService27-eyebrow">Alarmas Ajax · Barcelona</p>
            <h2 id="home-alarms-title">Alta seguridad con el ecosistema Ajax</h2>
            <p className="homeService27-description">
              Protegemos hogares, negocios y comunidades con detección avanzada y alertas en tiempo real en tu móvil. Con o sin conexión a central receptora, tú decides. Sin cuotas, sin permanencia.
            </p>
            <div className="homeService27-photo">
              <img src="/images/ajax-products-lineup.jpeg" alt="Kit de alarma Ajax: Hub, MotionCam, KeyPad y sirena" width="588" height="297" loading="lazy" decoding="async" />
            </div>
            <ul className="homeService27-benefits">
              {KEY_FACTS.map((fact) => <li key={fact}><Check size={17} aria-hidden="true" /><span>{fact}</span></li>)}
            </ul>
            <div className="homeService27-actions">
              <button type="button" className="homeService27-button" onClick={() => onOpenModal?.("Sistema de alarma")}>
                Solicitar presupuesto <ArrowRight size={17} aria-hidden="true" />
              </button>
              <a className="homeService27-button homeService27-button--secondary" href="tel:+34638109947">Llamar ahora</a>
            </div>
          </div>
          <div id="alarmas-kits" className="homeService27-kits" aria-labelledby="home-alarms-kits-title">
            <div className="homeService27-kitsHeading">
              <h3 id="home-alarms-kits-title">Kits de alarmas Ajax</h3>
              <p>Elige tu configuración y consulta todo lo que incluye.</p>
            </div>
            {ALARM_KITS.map((kit) => {
              const isOpen = open === kit.id;
              const headingId = "home-alarm-heading-" + kit.id;
              const panelId = "home-alarm-panel-" + kit.id;
              return (
                <div key={kit.id} className={"homeService27-kit" + (kit.highlight ? " homeService27-kit--highlight" : "")}>
                  <h4 className="homeService27-kitHeading">
                    <button id={headingId} type="button" className="homeService27-kitToggle" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : kit.id)}>
                      <span className="homeService27-kitCopy">
                        <span className="homeService27-badge">{kit.badge}</span>
                        <span className="homeService27-kitTitle">{kit.title}</span>
                        <span className="homeService27-kitSubtitle">{kit.subtitle}</span>
                        <span className="homeService27-kitDescription">{kit.tech.split("·")[0].trim()}</span>
                      </span>
                      <span className="homeService27-price">
                        {kit.isFrom && <span className="homeService27-from">Desde</span>}
                        <strong>{kit.price} €</strong>
                        {kit.ivaNote && <span>+ IVA</span>}
                        <ChevronDown size={20} aria-hidden="true" />
                      </span>
                    </button>
                  </h4>
                  <div id={panelId} className="homeService27-panel" hidden={!isOpen} role="region" aria-labelledby={headingId}>
                    <p className="homeService27-includes">{kit.subtitle} — incluye:</p>
                    <ul className="homeService27-items">
                      {kit.items.map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}
                    </ul>
                    <p className="homeService27-tech"><strong>Especificaciones técnicas: </strong>{kit.tech}</p>
                    {kit.expandNote?.map((note) => <p key={note} className="homeService27-note">{note}</p>)}
                    <button type="button" className="homeService27-button" onClick={() => onOpenModal?.(kit.title)}>
                      Solicitar presupuesto <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
            <Link className="homeService27-serviceLink" to="/alarmas-barcelona">
              Alarmas Ajax para casa y negocio en Barcelona <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <p className="homeService27-related">
          Antes de comparar kits, consulta{" "}
          <Link to="/BlogArticle/consejos-elegir-alarma-perfecta">qué tener en cuenta al elegir una alarma</Link>
          {" "}o utiliza la <Link to="/Calculadora">calculadora de presupuesto</Link>.
        </p>
      </div>
    </section>
  );
}
