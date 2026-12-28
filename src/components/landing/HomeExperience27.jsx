import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown, Fingerprint, Headphones, MapPin, Network, Plus, ScanLine, ShieldCheck, Smartphone, Video, Wrench } from "lucide-react";
import { businessStats } from "@/lib/businessStats";
import { openCookiePreferences } from "@/components/CookieBanner";
import "./homeExperience27.css";

const SERVICES = [
  { title: "Videoporteros", description: "Ve quién llama. Gestiona el acceso.", path: "/videoporteros", image: "/images/bticino-videoportero.jpeg", Icon: Video },
  { title: "Control de accesos", description: "Decide quién entra y cuándo.", path: "/control-accesos", image: "/images/control-accesos-biometrico.webp", Icon: Fingerprint },
  { title: "Redes informáticas", description: "Una conexión a la altura de tu espacio.", path: "/redes-informaticas", image: "/images/redes-rack-cableado-estructurado.webp", Icon: Network },
];
const STEPS = [
  { number: "01", title: "Entendemos tu espacio", description: "Revisamos accesos, zonas que quieres proteger y cómo vas a utilizar el sistema.", Icon: ScanLine },
  { number: "02", title: "Instalamos y configuramos", description: "Preparamos los equipos, la conexión y las funciones incluidas en tu instalación.", Icon: Wrench },
  { number: "03", title: "Lo dejamos en tus manos", description: "Te enseñamos a utilizar el sistema y la app. Puedes contar con nuestro servicio de soporte.", Icon: Smartphone },
];
const FAQS = [
  { question: "¿Necesito cámaras, una alarma o ambas?", answer: "Las cámaras permiten ver y revisar lo que ocurre; la alarma detecta intrusiones y genera avisos. Pueden complementarse. La elección depende de los accesos, el uso del espacio y el tipo de protección que necesitas." },
  { question: "¿El sistema tiene una cuota mensual?", answer: "Disponemos de soluciones sin cuota mensual. La conexión a una central receptora es opcional y tiene sus propias condiciones. Te explicamos qué incluye tu propuesta antes de elegir." },
  { question: "¿Qué incluye la instalación de cada kit?", answer: "En cada desplegable encontrarás los equipos, la instalación y las condiciones incluidas. El cableado adicional, las obras o las adaptaciones se valoran según el espacio y se concretan en la propuesta." },
  { question: "¿Podré utilizarlo desde el móvil?", answer: "Configuramos el acceso y los avisos disponibles según el equipo y la conectividad de la instalación, y te enseñamos a utilizar la aplicación correspondiente." },
];
const LOCALITIES = [
  ["Eixample", "/BarrioEixample"], ["L’Hospitalet", "/Hospitalet"], ["Badalona", "/Badalona"], ["Cornellà", "/Cornella"],
  ["Sant Cugat", "/SantCugat"], ["Castelldefels", "/Castelldefels"], ["Viladecans", "/Viladecans"], ["El Prat", "/ElPrat"], ["Terrassa", "/Terrassa"], ["Mataró", "/Mataro"],
];
const CITIES = [
  ["Barcelona", "barcelona"], ["Sabadell", "sabadell"], ["Girona", "girona"], ["Tarragona", "tarragona"], ["Lleida", "lleida"],
];

export default function HomeExperience27() {
  return (
    <div className="homeExperience27">
      <section className="homeExperience27-section" id="mas-soluciones" aria-labelledby="home-connected-title">
        <div className="homeExperience27-wrap">
          <div className="homeExperience27-sectionHeading">
            <div><p className="homeExperience27-eyebrow">03 · Un espacio conectado</p><h2 id="home-connected-title">Más control.<br /><span>Más posibilidades.</span></h2></div>
            <p>Seguridad, acceso y conectividad. Integramos la tecnología que necesita tu vivienda, negocio o comunidad.</p>
          </div>
          <div className="homeExperience27-services">
            {SERVICES.map(({ title, description, path, image, Icon }) => (
              <Link className="homeExperience27-service" to={path} key={path}>
                <div className="homeExperience27-serviceImage"><img src={image} alt="" width="640" height="360" loading="lazy" decoding="async" /><span><Icon size={20} aria-hidden="true" /></span></div>
                <div className="homeExperience27-serviceCopy"><h3>{title}</h3><p>{description}</p></div>
                <ArrowUpRight className="homeExperience27-serviceArrow" size={21} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <nav className="homeExperience27-secondaryLinks" aria-label="Más servicios tecnológicos">
            <Link to="/cerraduras">Cerraduras inteligentes <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link to="/sonorizacion">Sonorización <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link to="/MantenimientoSoporte">Mantenimiento y soporte <ArrowRight size={15} aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>

      <section className="homeExperience27-section homeExperience27-section--process" aria-labelledby="home-process-title">
        <div className="homeExperience27-wrap">
          <div className="homeExperience27-sectionHeading">
            <div><p className="homeExperience27-eyebrow">Instalación · Configuración · Soporte</p><h2 id="home-process-title">Tecnología que funciona.<br /><span>Un equipo que responde.</span></h2></div>
            <Link className="homeExperience27-inlineLink" to="/SobreNosotros">Conoce Premium Tech Security <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <ol className="homeExperience27-process">
            {STEPS.map(({ number, title, description, Icon }) => (
              <li key={number}><div className="homeExperience27-stepTop"><span>{number}</span><Icon size={24} aria-hidden="true" /></div><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
          <div className="homeExperience27-trust">
            <span><ShieldCheck size={18} aria-hidden="true" /> Equipos y condiciones claros</span>
            <span><Headphones size={18} aria-hidden="true" /> Servicio de mantenimiento y soporte</span>
            <a href={businessStats.mapsUrl} target="_blank" rel="noopener noreferrer">Opiniones en Google <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="homeExperience27-section" aria-labelledby="home-faq-title">
        <div className="homeExperience27-wrap homeExperience27-faqGrid">
          <div className="homeExperience27-faqIntro"><p className="homeExperience27-eyebrow">Decide con claridad</p><h2 id="home-faq-title">Antes de elegir,<br /><span>resolvemos tus dudas.</span></h2><p>Lo que necesitas saber para dar el siguiente paso.</p>
            <nav className="homeExperience27-reading" aria-label="Guías para elegir seguridad">
              <Link to="/BlogArticle/comparativa-alarmas-espana-2026">Comparativa de alarmas <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link to="/MapaRiesgo">Información de seguridad por zona <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link to="/Blog">Todas las guías de seguridad <ArrowRight size={16} aria-hidden="true" /></Link>
            </nav>
          </div>
          <div className="homeExperience27-faqs">{FAQS.map(({ question, answer }) => <details className="homeExperience27-faq" key={question} name="home-security-faq"><summary>{question}<Plus size={19} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="homeExperience27-section homeExperience27-section--coverage" aria-labelledby="home-coverage-title">
        <div className="homeExperience27-wrap">
          <div className="homeExperience27-sectionHeading"><div><p className="homeExperience27-eyebrow"><MapPin size={15} aria-hidden="true" /> Cerca de ti</p><h2 id="home-coverage-title">Barcelona.<br /><span>Y donde nos necesitas.</span></h2></div><p>Instalaciones en Barcelona y área metropolitana, además de otras zonas de Catalunya. Consulta las soluciones de tu localidad.</p></div>
          <div className="homeExperience27-cities">{CITIES.map(([name, slug]) => <div key={slug}><span>{name}</span><Link to={"/camaras-" + slug}>Cámaras <ArrowUpRight size={14} aria-hidden="true" /></Link><Link to={"/alarmas-" + slug}>Alarmas <ArrowUpRight size={14} aria-hidden="true" /></Link></div>)}</div>
          <details className="homeExperience27-localities"><summary>Más zonas de instalación <ChevronDown size={18} aria-hidden="true" /></summary><div>{LOCALITIES.map(([name, path]) => <Link key={path} to={path}>{name}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}</div><p>También atendemos consultas de Gràcia, Sarrià-Sant Gervasi, Sants-Montjuïc, Les Corts, Esplugues, Gavà y Granollers.</p></details>
        </div>
      </section>
    </div>
  );
}

export function HomeFooter27() {
  return (
    <footer className="homeFooter27">
      <div className="homeExperience27-wrap">
        <div className="homeFooter27-main">
          <div className="homeFooter27-brand"><Link className="homeFooter27-logo" to="/" aria-label="Premium Tech Security, inicio"><img src="/images/logo-premium-blanco.webp" alt="Premium Tech Security" width="1024" height="683" loading="lazy" decoding="async" /></Link><p>Seguridad y tecnología para los espacios que te importan.</p></div>
          <address><a className="homeFooter27-phone" href={"tel:" + businessStats.phone}>{businessStats.phoneDisplay}</a><a href={"mailto:" + businessStats.email}>{businessStats.email}</a><span>{businessStats.addressText}</span></address>
          <nav aria-label="Información de Premium Tech Security"><Link to="/Contact">Contacto <ArrowUpRight size={16} aria-hidden="true" /></Link><Link to="/Servicios">Todos los servicios <ArrowUpRight size={16} aria-hidden="true" /></Link><Link to="/tecnologia">Tecnología <ArrowUpRight size={16} aria-hidden="true" /></Link><Link to="/GuiaSeguridadBarcelona">Guía de seguridad en Barcelona <ArrowUpRight size={16} aria-hidden="true" /></Link></nav>
        </div>
        <div className="homeFooter27-bottom"><span>© Premium Tech Security · NIF B67014076</span><nav aria-label="Información legal"><Link to="/AvisoLegal">Aviso legal</Link><Link to="/Privacidad">Privacidad</Link><Link to="/Cookies">Cookies</Link><button type="button" onClick={openCookiePreferences}>Preferencias de cookies</button></nav></div>
      </div>
    </footer>
  );
}
