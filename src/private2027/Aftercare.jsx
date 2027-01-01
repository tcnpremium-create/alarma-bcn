import { openCookiePreferences } from '@/components/CookieBanner';
import { IS_PRIVATE_REVIEW } from '@/lib/privateReview';
import React from 'react';
import { Link } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { Camera, ShieldCheck, DoorOpen, KeyRound, MessagesSquare, Wrench, Smartphone, Headphones, Star, Plus } from 'lucide-react';
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_URL } from '@/data/googleReviews';
import { businessStats } from '@/lib/businessStats';
import './aftercare.css';

const SPACES = [
  {
    id: 'vivienda', label: 'Vivienda', title: 'Que volver a casa sea desconectar.',
    intro: 'Tu puerta, tus ventanas, las personas que más te importan. Empezamos por entender cómo es tu vivienda y cómo la utilizas.',
    priorities: ['Accesos que quieres proteger', 'Estancias y zonas exteriores', 'Avisos y control desde tu móvil'],
    solutions: [
      { title: 'Alarma Ajax para tu hogar', copy: 'Protección de accesos y detección de movimiento, con el equipo adecuado a cada estancia.', href: '/alarmas-barcelona', Icon: ShieldCheck },
      { title: 'Cámaras para ver lo que importa', copy: 'Entradas, jardín o garaje, con grabación local y acceso remoto según la configuración.', href: '/camaras-barcelona', Icon: Camera },
    ],
  },
  {
    id: 'negocio', label: 'Negocio', title: 'Tu negocio, también cuando no estás.',
    intro: 'Cada comercio tiene un ritmo distinto. Estudiamos accesos, zonas de trabajo y horarios para elegir una instalación que te resulte útil.',
    priorities: ['Entradas y zonas de atención', 'Grabación y permisos de consulta', 'Protección al cerrar el negocio'],
    solutions: [
      { title: 'Videovigilancia para tu actividad', copy: 'Cámaras y almacenamiento dimensionados para las zonas que necesitas supervisar.', href: '/camaras-barcelona', Icon: Camera },
      { title: 'Alarma para proteger el cierre', copy: 'Una configuración Ajax adaptada al local, ampliable con dispositivos compatibles.', href: '/alarmas-barcelona', Icon: ShieldCheck },
    ],
  },
  {
    id: 'comunidad', label: 'Comunidad', title: 'La tranquilidad de todos empieza en el portal.',
    intro: 'Una solución para el edificio y para quienes viven en él. Valoramos los accesos, las zonas comunes y quién debe utilizar cada función.',
    priorities: ['Portal y accesos compartidos', 'Usuarios y permisos definidos', 'Necesidades de la comunidad'],
    solutions: [
      { title: 'Videoporteros para recibir mejor', copy: 'Comunicación y apertura del portal, con opciones adecuadas a la instalación del edificio.', href: '/videoporteros', Icon: DoorOpen },
      { title: 'Cámaras en zonas comunes', copy: 'Cobertura de los espacios acordados y acceso a las imágenes para personas autorizadas.', href: '/camaras-barcelona', Icon: Camera },
    ],
  },
  {
    id: 'parking', label: 'Parking', title: 'Control en cada entrada y salida.',
    intro: 'Rampas, puertas, recorridos y zonas de paso. Elegimos los equipos según las distancias, la iluminación y las condiciones del aparcamiento.',
    priorities: ['Entradas y salidas de vehículos', 'Visibilidad según la iluminación', 'Acceso de personas autorizadas'],
    solutions: [
      { title: 'Cámaras para tu aparcamiento', copy: 'Ópticas, ubicaciones y grabación estudiadas para el espacio que necesitas cubrir.', href: '/camaras-barcelona', Icon: Camera },
      { title: 'Control de accesos', copy: 'Gestión de credenciales y permisos, según el sistema y los equipos instalados.', href: '/control-accesos', Icon: KeyRound },
    ],
  },
];

const PROCESS = [
  { title: 'Te escuchamos.', text: 'Nos cuentas qué quieres proteger. Revisamos el espacio y concretamos los equipos y el alcance de la instalación.', Icon: MessagesSquare },
  { title: 'Lo instalamos contigo.', text: 'Acordamos la ubicación de los dispositivos y dejamos el sistema configurado para su uso.', Icon: Wrench },
  { title: 'Te enseñamos a utilizarlo.', text: 'Configuramos el acceso móvil cuando corresponda y repasamos las funciones de tus equipos.', Icon: Smartphone },
  { title: 'Seguimos a tu lado.', text: 'Puedes consultar dudas y valorar asistencia o mantenimiento según las necesidades de tu instalación.', Icon: Headphones },
];

const REVIEWS = ['Corin D.', 'Laia G.', 'Marta S.'].map((name) => GOOGLE_REVIEWS.find((review) => review.name === name)).filter(Boolean);

export const AFTERCARE_FAQS = [
  { q: '¿El sistema será de mi propiedad?', a: 'Sí. Los equipos que compras e instalamos son tuyos. En la propuesta detallamos los dispositivos y los servicios incluidos para que tengas claro qué estás contratando.' },
  { q: '¿Tengo que pagar una cuota mensual?', a: 'Los kits se pueden instalar sin cuota mensual obligatoria. En alarmas, la conexión a una central receptora es opcional y se contrata aparte. Cualquier servicio adicional se detalla antes de contratarlo.' },
  { q: '¿Qué incluye la instalación?', a: 'Depende del kit y del espacio. Concretamos los equipos, la colocación, el cableado incluido y la configuración. Las adaptaciones, ampliaciones u obras que puedan hacer falta se valoran por separado y se explican en la propuesta.' },
  { q: '¿Puedo consultar el sistema desde el móvil?', a: 'Configuramos las aplicaciones compatibles con los equipos instalados. Las cámaras pueden permitir consultar imágenes y grabaciones; la app de alarma permite gestionar el sistema y recibir avisos. El acceso remoto necesita las conexiones correspondientes y las funciones dependen de cada modelo.' },
  { q: '¿Podéis venir a ver el espacio?', a: 'Sí, podemos coordinar una visita para estudiar la instalación. Nos indicas el municipio, el tipo de inmueble y lo que quieres proteger, y concretamos contigo el siguiente paso.' },
];

function SpaceSelector() {
  return <section className="s27-after-spaces s27-section" id="tu-espacio" aria-labelledby="s27-space-title">
    <div className="s27-wrap">
      <div className="s27-after-section-heading">
        <p className="s27-eyebrow">A tu manera de vivir</p>
        <h2 id="s27-space-title">¿Qué quieres proteger?</h2>
        <p>La tecnología empieza por entender tu espacio.</p>
      </div>
      <Tabs.Root defaultValue="vivienda" className="s27-after-tabs">
        <Tabs.List className="s27-after-tab-list" aria-label="Tipo de espacio">
          {SPACES.map((space) => <Tabs.Trigger key={space.id} value={space.id} className="s27-after-tab">{space.label}</Tabs.Trigger>)}
        </Tabs.List>
        {SPACES.map((space) => <Tabs.Content key={space.id} value={space.id} className="s27-after-space-panel">
          <div className="s27-after-space-story">
            <h3>{space.title}</h3>
            <p>{space.intro}</p>
            <ul>{space.priorities.map((priority) => <li key={priority}>{priority}</li>)}</ul>
          </div>
          <div className="s27-after-space-solutions">
            <p className="s27-after-label">Soluciones que puedes explorar</p>
            {space.solutions.map(({ title, copy, href, Icon }) => <Link className="s27-after-solution" key={href} to={href}>
              <span className="s27-after-solution-icon"><Icon size={28} strokeWidth={1.5} aria-hidden="true" /></span>
              <div><h4>{title}</h4><p>{copy}</p><span className="s27-after-explore">Conocer la solución</span></div>
            </Link>)}
            <p className="s27-after-space-note">La configuración se confirma con un técnico.</p>
          </div>
        </Tabs.Content>)}
      </Tabs.Root>
    </div>
  </section>;
}

function InstallationProcess() {
  return <section className="s27-after-process s27-section" id="como-trabajamos" aria-labelledby="s27-process-title">
    <div className="s27-wrap s27-after-process-grid">
      <div className="s27-after-process-intro">
        <p className="s27-eyebrow">De la primera conversación al día a día</p>
        <h2 id="s27-process-title">Bien instalado.<br />Bien explicado.</h2>
        <p>La tranquilidad también es saber a quién preguntar.</p>
        <Link to="/SobreNosotros" className="s27-after-text-link">Conoce a Premium Tech Security</Link>
      </div>
      <ol className="s27-after-process-list">
        {PROCESS.map(({ title, text, Icon }) => <li key={title}>
          <span className="s27-after-process-icon"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
          <div><h3>{title}</h3><p>{text}</p></div>
        </li>)}
      </ol>
    </div>
  </section>;
}

function CustomerReviews() {
  return <section className="s27-after-reviews s27-section" id="opiniones" aria-labelledby="s27-reviews-title">
    <div className="s27-wrap">
      <div className="s27-after-reviews-heading">
        <div><p className="s27-eyebrow">Experiencias de clientes</p><h2 id="s27-reviews-title">La confianza tiene<br />nombres propios.</h2></div>
        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="s27-after-text-link">Ver opiniones en Google</a>
      </div>
      <div className="s27-after-review-grid">
        {REVIEWS.map((review) => <figure key={review.name} className="s27-after-review">
          <span className="s27-after-stars" role="img" aria-label={`${review.stars} de 5 estrellas`}>{Array.from({ length: review.stars }, (_, i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}</span>
          <blockquote lang={review.name === 'Laia G.' ? 'ca' : 'es'}><p>«{review.text}»</p></blockquote>
          <figcaption><span className="s27-after-review-initial" aria-hidden="true">{review.name.charAt(0)}</span><div><strong>{review.name}</strong><span>Reseña en Google · {review.date}</span></div></figcaption>
        </figure>)}
      </div>
    </div>
  </section>;
}

function CommonQuestions() {
  return <section className="s27-after-faq s27-section" id="preguntas-frecuentes" aria-labelledby="s27-faq-title">
    <div className="s27-wrap s27-after-faq-grid">
      <div className="s27-after-section-heading"><p className="s27-eyebrow">Todo claro, desde el principio</p><h2 id="s27-faq-title">Antes de elegir.</h2><p>Las respuestas que ayudan a decidir.</p></div>
      <div className="s27-after-faq-list">{AFTERCARE_FAQS.map(({ q, a }) => <details key={q}><summary>{q}<Plus size={20} aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
    </div>
  </section>;
}

export function AftercareFooter() {
  return <footer className="s27-after-footer">
    <div className="s27-wrap">
      <div className="s27-after-footer-top">
        <div className="s27-after-footer-brand">
          <Link to="/" className="s27-after-logo" aria-label="Premium Tech Security, inicio"><img src="/images/logo-premium-blanco.webp" alt="Premium Tech Security" width="1024" height="683" loading="lazy" /></Link>
          <p>Seguridad para tu vida.<br />Tecnología que sabes utilizar.</p>
          <address><a href={`tel:${businessStats.phone}`}>{businessStats.phoneDisplay}</a><a href={`mailto:${businessStats.email}`}>{businessStats.email}</a><span>{businessStats.addressText}</span></address>
        </div>
        <nav aria-label="Soluciones de seguridad" className="s27-after-footer-nav"><h2>Soluciones</h2><Link to="/camaras-barcelona">Cámaras de seguridad</Link><Link to="/alarmas-barcelona">Alarmas Ajax</Link><Link to="/videoporteros" className="s27-after-footer-featured">Videoporteros</Link><Link to="/control-accesos">Control de accesos</Link><Link to="/cerraduras">Cerraduras inteligentes</Link><Link to="/redes-informaticas">Redes informáticas</Link><Link to="/sonorizacion">Sonorización</Link></nav>
        <nav aria-label="Servicio en Barcelona y Catalunya" className="s27-after-footer-nav"><h2>Cerca de ti</h2><Link to="/camaras-barcelona">Cámaras en Barcelona</Link><Link to="/alarmas-barcelona">Alarmas en Barcelona</Link><Link to="/camaras-sabadell">Cámaras en Sabadell</Link><Link to="/alarmas-sabadell">Alarmas en Sabadell</Link><Link to="/Hospitalet">L’Hospitalet</Link><Link to="/Terrassa">Terrassa</Link><Link to="/SantCugat">Sant Cugat</Link></nav>
        <nav aria-label="Sobre Premium Tech Security" className="s27-after-footer-nav"><h2>Premium</h2><Link to="/SobreNosotros">Quiénes somos</Link><Link to="/MantenimientoSoporte">Mantenimiento y soporte</Link><Link to="/Promociones">Kits y precios</Link><Link to="/Blog">Guías de seguridad</Link><Link to="/GuiaSeguridadBarcelona">Guía de Barcelona</Link><Link to="/tecnologia">Tecnología</Link><Link to="/Contact">Contacto</Link><a href={businessStats.mapsUrl} target="_blank" rel="noopener noreferrer">Cómo llegar</a></nav>
      </div>
      <div className="s27-after-footer-bottom"><p>© {new Date().getFullYear()} Premium Tech Security</p><nav aria-label="Información legal"><Link to="/AvisoLegal">Aviso legal</Link><Link to="/Privacidad">Privacidad</Link><Link to="/Cookies">Cookies</Link>{!IS_PRIVATE_REVIEW && <button type="button" onClick={openCookiePreferences}>Preferencias de cookies</button>}</nav></div>
    </div>
  </footer>;
}

export default function Aftercare() {
  return <div className="s27-after"><SpaceSelector /><InstallationProcess /><CustomerReviews /><CommonQuestions /><AftercareFooter /></div>;
}
