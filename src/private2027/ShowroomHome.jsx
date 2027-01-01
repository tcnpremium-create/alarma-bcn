import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, useReducedMotion } from 'framer-motion';
import { Plus, Pause, Play, ShieldCheck, Wrench, Smartphone } from 'lucide-react';
import AdvancedSEO from '@/components/seo/AdvancedSEO';
import { CAMERA_KITS } from '@/data/cameraKits';
import { ALARM_KITS } from '@/data/alarmKits';
import { CAMERA_IMAGE, Price, KitDialog, SystemShowcase } from './Products';
import Aftercare from './Aftercare';

export default function ShowroomHome() {
  const [dialog, setDialog] = useState(null);
  const [moving, setMoving] = useState(true);
  const reduce = useReducedMotion();
  return <div className="s27-home">
    <Helmet><link rel="preload" as="image" href={CAMERA_IMAGE} /></Helmet>
    <AdvancedSEO title="Instaladores de Alarmas y Cámaras en Barcelona | Premium Tech" description="Empresa instaladora de alarmas Ajax y cámaras de seguridad en Barcelona. Protegemos viviendas, negocios y comunidades. Presupuesto gratis: 638 10 99 47." canonicalUrl="https://alarmasenbarcelona.com" />
    <main>
      <section className="s27-hero">
        <div className="s27-wrap">
          <div className="s27-hero-heading"><div><span className="s27-eyebrow">Barcelona · Sabadell · Vallès</span><h1>Cámaras y alarmas.<br /><span>Tu tranquilidad, instalada.</span></h1></div><p>Instalamos cámaras y alarmas Ajax en Barcelona y Sabadell.<br className="s27-desktop-only" /> Equipos en propiedad.</p></div>
          <div className="s27-hero-products">
            <article className="s27-camera-card">
              <div className={`s27-hero-photo ${moving && !reduce ? 'is-moving' : ''}`}><img src={CAMERA_IMAGE} width={1024} height={537} loading="eager" alt="Vista de varias cámaras CCTV completas; imagen orientativa de la gama, no del kit concreto" /></div>
              <div className="s27-product-label"><span>Cámaras de seguridad</span>{!reduce && <button className="s27-icon s27-motion-control" aria-label={moving ? 'Pausar movimiento de la fotografía' : 'Activar movimiento de la fotografía'} aria-pressed={!moving} onClick={() => setMoving(value => !value)}>{moving ? <Pause size={15} /> : <Play size={15} />}</button>}</div>
              <div className="s27-camera-card-copy"><h2><span className="s27-camera-desktop-title">Tu seguridad.<br />Bajo control.</span><span className="s27-camera-mobile-title">Cámaras<br />que protegen.</span></h2><p>Ver. Grabar. Consultar.</p></div>
              <div className="s27-product-bottom"><div><Price kit={CAMERA_KITS[0]} /><p>2 cámaras + grabador + instalación</p></div><button className="s27-round" aria-label="Ver qué incluye el kit de cámaras" onClick={() => setDialog('cameras')}><Plus size={23} /></button></div>
              {typeof window === 'undefined'
                ? <a className="s27-explore-label inline-flex items-center" href="/camaras-barcelona">Explorar cámaras</a>
                : <button className="s27-explore-label" onClick={() => setDialog('cameras')}>Explorar cámaras</button>}
            </article>
            <article className="s27-alarm-card">
              <div className="s27-product-label"><span>Alarmas Ajax</span><ShieldCheck size={19} /></div>
              <h2>Tu espacio.<br />Tu control.</h2>
              <div className="s27-hero-kit" aria-label="Central, detector, contacto, mando y sirena Ajax">{ALARM_KITS[0].photos.map((photo, i) => <motion.img key={photo.img} className={`s27-kit-piece s27-piece-${i}`} src={photo.img} alt={photo.label} width={640} height={640} loading="eager" whileHover={reduce ? undefined : { y: -7 }} transition={{ type: 'spring', stiffness: 180, damping: 20 }} />)}</div>
              <div className="s27-product-bottom"><div><Price kit={ALARM_KITS[0]} /><p>Kit Hogar · instalación incluida</p></div><button className="s27-round" aria-label="Ver qué incluye la alarma Ajax" onClick={() => setDialog('alarms')}><Plus size={23} /></button></div>
              {typeof window === 'undefined'
                ? <a className="s27-explore-label inline-flex items-center" href="/alarmas-barcelona">Descubrir Ajax</a>
                : <button className="s27-explore-label" onClick={() => setDialog('alarms')}>Descubrir Ajax</button>}
            </article>
          </div>
          <div className="s27-hero-caption"><span>Precios + IVA. Cámaras: desde, según configuración. Imagen orientativa de la gama CCTV.</span><span>Diseñado para tu espacio.</span></div>
          <div className="s27-service-strip"><span><Wrench size={19} />Instalación profesional</span><span><Smartphone size={19} />Configuración del móvil</span><span><ShieldCheck size={19} />Equipo en propiedad</span></div>
        </div>
      </section>
      <nav className="s27-section-nav" aria-label="Explora la página"><a href="#camaras">Cámaras</a><a href="#alarmas">Ajax</a><a href="#tu-espacio">Tu espacio</a><a href="#mas-soluciones">Más soluciones</a></nav>
      <SystemShowcase type="cameras" />
      <SystemShowcase type="alarms" />
      <section className="s27-solutions s27-section" id="mas-soluciones"><div className="s27-wrap"><div className="s27-section-heading"><div><span className="s27-eyebrow">Seguridad que conecta</span><h2>Todo funciona mejor<br />cuando funciona junto.</h2></div><p>Completa tu instalación con tecnología útil para cada acceso y cada espacio.</p></div><div className="s27-solution-grid">
        <Link to="/videoporteros" className="s27-solution s27-solution-main"><img src="/images/videoportero.webp" alt="Videoportero de acceso" width={1000} height={750} loading="lazy" /><div><span>Ver antes de abrir</span><h3>Videoporteros</h3><p>Viviendas y comunidades.</p></div><Plus size={23} /></Link>
        <Link to="/control-accesos" className="s27-solution"><img src="/images/control-accesos-biometrico.webp" alt="Equipo de control de accesos" width={1200} height={800} loading="lazy" /><div><span>Decide quién entra</span><h3>Control de accesos</h3></div><Plus size={23} /></Link>
        <Link to="/cerraduras" className="s27-solution"><img src="/images/cerradura-inteligente-puerta.webp" alt="Cerradura inteligente en una puerta" width={1200} height={900} loading="lazy" /><div><span>Tu puerta, conectada</span><h3>Cerraduras inteligentes</h3></div><Plus size={23} /></Link>
      </div><div className="s27-secondary-services"><Link to="/redes-informaticas">Redes informáticas <Plus size={16} /></Link><Link to="/sonorizacion">Sonorización profesional <Plus size={16} /></Link><Link to="/MantenimientoSoporte">Mantenimiento y soporte <Plus size={16} /></Link></div></div></section>
      <Aftercare />
    </main>
    <KitDialog type={dialog} onClose={() => setDialog(null)} />
  </div>;
}
