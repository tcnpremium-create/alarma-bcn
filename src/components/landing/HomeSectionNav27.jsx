import React from "react";
import { ArrowDown } from "lucide-react";
import "./homeSectionNav27.css";

const SECTIONS = [
  { number: "01", label: "Cámaras", href: "#home-cameras-title", service: "Cámaras de seguridad" },
  { number: "02", label: "Alarmas", href: "#home-alarms-title", service: "Alarma" },
  { number: "03", label: "Más soluciones", href: "#mas-soluciones" },
  { number: "04", label: "Cómo trabajamos", href: "#home-process-title" },
];

export default function HomeSectionNav27({ onSelectService }) {
  return (
    <nav className="sectionNav27" aria-label="Accesos a las secciones de la portada">
      <div className="sectionNav27-scroll">
        <ol>
          {SECTIONS.map(({ number, label, href, service }) => (
            <li key={href}>
              <a href={href} onClick={() => service && onSelectService?.(service)}>
                <span className="sectionNav27-number" aria-hidden="true">{number}</span>
                <span>{label}</span>
                <ArrowDown size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
