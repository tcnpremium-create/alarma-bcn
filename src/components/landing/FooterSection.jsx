import { ArrowUp, ArrowUpRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { openCookiePreferences } from "@/components/CookieBanner";
import { businessStats } from "@/lib/businessStats";

const LOGO_BLANCO = "/images/logo-premium-blanco.webp";

const SEGURIDAD = [
  { label: "Cámaras de seguridad", href: "/camaras-barcelona" },
  { label: "Alarmas", href: "/alarmas-barcelona" },
  { label: "Videoporteros", href: "/videoporteros" },
  { label: "Control de accesos", href: "/control-accesos" },
  { label: "Cerraduras", href: "/cerraduras" },
  { label: "Kits y precios", href: "/Promociones" },
  { label: "Mantenimiento y soporte", href: "/MantenimientoSoporte" },
];

const TECNOLOGIA = [
  { label: "Redes informáticas", href: "/redes-informaticas" },
];

const SONIDO = [
  { label: "Sonorización profesional", href: "/sonorizacion" },
];

// La columna "Zonas" enlazaba solo a las páginas de cámaras, y por eso las
// 4 landings /alarmas-{ciudad} recibían un único enlace en todo el sitio
// (desde la home) mientras las de cámaras tenían uno en cada página.
// Ahora cada servicio tiene su columna de zonas.
const ZONAS_ALARMAS = [
  { label: "Alarmas en Barcelona", href: "/alarmas-barcelona" },
  { label: "Alarmas en Sabadell", href: "/alarmas-sabadell" },
  { label: "Alarmas en Girona", href: "/alarmas-girona" },
  { label: "Alarmas en Tarragona", href: "/alarmas-tarragona" },
  { label: "Alarmas en Lleida", href: "/alarmas-lleida" },
];

const ZONAS_CAMARAS = [
  { label: "Cámaras en Barcelona", href: "/camaras-barcelona" },
  { label: "Cámaras en Sabadell", href: "/camaras-sabadell" },
  { label: "Cámaras en Girona", href: "/camaras-girona" },
  { label: "Cámaras en Tarragona", href: "/camaras-tarragona" },
  { label: "Cámaras en Lleida", href: "/camaras-lleida" },
  { label: "L'Hospitalet", href: "/Hospitalet" },
];

export default function FooterSection() {
  return (
    <footer className="foot27">
      <div className="footTop27 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/Servicios">Explorar servicios <ArrowUpRight size={18}/></Link>
        <button type="button" onClick={()=>{window.scrollTo({top:0});document.querySelector('header a[href="/"]')?.focus({preventScroll:true})}}>Volver arriba <ArrowUp size={17}/></button>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1 - Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img src={LOGO_BLANCO} alt="Premium Tech Security" width={1024} height={683} loading="lazy" decoding="async" className="h-12 w-auto mb-4" />
            <p className="text-white/60 text-sm leading-relaxed">
              Instaladores certificados en Barcelona y Catalunya
            </p>
            <address className="not-italic text-white/60 text-sm leading-relaxed mt-4 space-y-1">
              <p>{businessStats.addressText}</p>
              <p><a href={`tel:${businessStats.phone}`} className="hover:text-white transition-colors">{businessStats.phoneDisplay}</a></p>
              <p><a href={`tel:${businessStats.gbpPhone}`} className="hover:text-white transition-colors">{businessStats.gbpPhoneDisplay}</a></p>
              <p><a href={businessStats.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Ver en Google Maps · {businessStats.googleRating}★ ({businessStats.googleReviewCount} reseñas)</a></p>
              <p><a href={`mailto:${businessStats.email}`} className="hover:text-white transition-colors">{businessStats.email}</a></p>
            </address>
          </div>

          {/* Column 2 - Seguridad */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Seguridad</h3>
            <ul className="space-y-2">
              {SEGURIDAD.map((s) => (
                <li key={s.href}>
                  <Link to={s.href} className="text-white/60 hover:text-white text-sm transition-colors">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Tecnología + Sonido */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Tecnología</h3>
            <ul className="space-y-2 mb-6">
              {TECNOLOGIA.map((t) => (
                <li key={t.href}>
                  <Link to={t.href} className="text-white/60 hover:text-white text-sm transition-colors">{t.label}</Link>
                </li>
              ))}
            </ul>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Sonido</h3>
            <ul className="space-y-2">
              {SONIDO.map((s) => (
                <li key={s.href}>
                  <Link to={s.href} className="text-white/60 hover:text-white text-sm transition-colors">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Alarmas por zona */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Alarmas por zona</h3>
            <ul className="space-y-2">
              {ZONAS_ALARMAS.map((z) => (
                <li key={z.href}>
                  <Link to={z.href} className="text-white/60 hover:text-white text-sm transition-colors">{z.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5 - Cámaras por zona */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Cámaras por zona</h3>
            <ul className="space-y-2">
              {ZONAS_CAMARAS.map((z) => (
                <li key={z.href}>
                  <Link to={z.href} className="text-white/60 hover:text-white text-sm transition-colors">{z.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-white/70 text-xs">
            <span>© 2026 Premium Tech Security · NIF B67014076</span>
            <div className="flex items-center gap-4">
              <Link to="/AvisoLegal" className="hover:text-white transition-colors">Aviso Legal</Link>
              <Link to="/Privacidad" className="hover:text-white transition-colors">Privacidad</Link>
              <Link to="/Cookies" className="hover:text-white transition-colors">Cookies</Link>
              <button
                type="button"
                onClick={() => openCookiePreferences()}
                className="hover:text-white transition-colors underline-offset-2"
              >
                Preferencias de cookies
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}