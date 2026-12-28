import React from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

// Localidades realmente cubiertas: área metropolitana de Barcelona +
// capitales de provincia donde existen páginas locales dedicadas
// (camaras-X / alarmas-X). Lista única — no repetir en otras secciones de Home.
const ZONES = [
  "Barcelona", "Eixample", "Gràcia", "Sarrià-Sant Gervasi", "Sants-Montjuïc",
  "Les Corts", "Hospitalet de Llobregat", "Badalona", "Cornellà", "Esplugues",
  "Sant Cugat", "Castelldefels", "Gavà", "Viladecans", "El Prat de Llobregat", "Terrassa", "Sabadell",
  "Mataró", "Granollers", "Girona", "Tarragona", "Lleida",
];

const LOCAL_ROUTES = new Map([
  ["Eixample", "/BarrioEixample"],
  ["Hospitalet de Llobregat", "/Hospitalet"],
  ["Badalona", "/Badalona"],
  ["Cornellà", "/Cornella"],
  ["Sant Cugat", "/SantCugat"],
  ["Castelldefels", "/Castelldefels"],
  ["Viladecans", "/Viladecans"],
  ["El Prat de Llobregat", "/ElPrat"],
  ["Terrassa", "/Terrassa"],
  ["Mataró", "/Mataro"],
]);

const LOCAL_PAGES = [
  { text: "Cámaras de Seguridad en Barcelona", to: "/camaras-barcelona" },
  { text: "Cámaras de Seguridad en Sabadell", to: "/camaras-sabadell" },
  { text: "Cámaras de Seguridad en Girona", to: "/camaras-girona" },
  { text: "Cámaras de Seguridad en Tarragona", to: "/camaras-tarragona" },
  { text: "Cámaras de Seguridad en Lleida", to: "/camaras-lleida" },
  { text: "Alarmas en Barcelona", to: "/alarmas-barcelona" },
  { text: "Alarmas en Sabadell", to: "/alarmas-sabadell" },
  { text: "Alarmas en Girona", to: "/alarmas-girona" },
  { text: "Alarmas en Tarragona", to: "/alarmas-tarragona" },
  { text: "Alarmas en Lleida", to: "/alarmas-lleida" },
];

export default function HomeSeoLocal() {
  return (
    <section style={{ backgroundColor: "#F8F9FA", padding: "64px 20px" }}>
      <div className="max-w-4xl mx-auto">
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <MapPin style={{ width: 20, height: 20, color: "#E53E3E" }} />
            <span style={{ color: "#C53030", fontWeight: 600, fontSize: 13, }}>
              Cobertura
            </span>
          </div>
          <h2 style={{ fontWeight: 900, fontSize: 28, color: "#0A0A1A", margin: 0, lineHeight: 1.2 }}>
            Dónde trabajamos
          </h2>
          <p style={{ color: "#6B7280", fontSize: 16, marginTop: 12, maxWidth: 620, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
            Realizamos instalaciones de cámaras de seguridad, alarmas, videoporteros y soluciones tecnológicas en Barcelona y área metropolitana, además de otras zonas de Catalunya.
          </p>
        </div>

        {/* Localidades — lista única */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 36 }}>
          {ZONES.map((zone) => {
            const route = LOCAL_ROUTES.get(zone);
            const chip = "inline-flex min-h-11 items-center rounded-full border border-gray-200 bg-white px-4 text-[13px] font-semibold";
            return route ? (
              <Link key={zone} to={route} className={`${chip} text-[#9B2C2C] underline underline-offset-4 hover:border-red-700`}>
                {zone}
              </Link>
            ) : (
              <span key={zone} className={`${chip} text-gray-700`}>{zone}</span>
            );
          })}
        </div>

        {/* Enlaces a páginas locales diferenciadas */}
        <div className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
          <p style={{ color: "#6B7280", fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
            Páginas por ciudad
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-6 gap-y-2">
            {LOCAL_PAGES.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{ color: "#4B5563", fontSize: 13, textDecoration: "none" }}
                className="hover:text-[#E53E3E] hover:underline"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
