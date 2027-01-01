import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Aperture, Camera, ShieldCheck, Building2, House, MapPin, LockKeyhole } from 'lucide-react';
import { useLeadDrawer } from '@/context/LeadDrawerContext';
import { getServiceForPath } from '@/lib/serviceByPath';
import { IS_PRIVATE_REVIEW } from '@/lib/privateReview';
import LeadFormDrawer from '@/components/landing/LeadFormDrawer';
import { useHubSpotTracking } from '@/components/tracking/useHubSpotTracking';
import Navigation from './Navigation';
import './showroom.css';
import './launch2027.css';

// React handlers run at the root before this document-bubble fallback. Respect
// their preventDefault so an explicit kit/article service is never overwritten.
export function handlePrivateQuoteLink(event, pathname, openDrawer, currentService = '') {
  if (event.defaultPrevented) return false;
  const anchor = event.target?.closest?.('a[href]');
  const href = anchor?.getAttribute('href');
  if (href !== '/#contacto' && href !== '#contacto') return false;
  event.preventDefault();
  openDrawer(getServiceForPath(pathname) || currentService || '');
  return true;
}

export function PrivateQuote() {
  const { open, service, closeDrawer } = useLeadDrawer();
  return <Dialog.Root open={open} onOpenChange={value => !value && closeDrawer()}>
    <Dialog.Portal><Dialog.Overlay className="s27-overlay" />
      <Dialog.Content className="s27-dialog s27-quote">
        <div className="s27-dialog-top"><span className="s27-eyebrow">Hablemos de tu espacio</span><Dialog.Close className="s27-icon" aria-label="Cerrar formulario"><X size={20} /></Dialog.Close></div>
        <Dialog.Title>Tu seguridad empieza aquí.</Dialog.Title>
        <Dialog.Description>Cuéntanos qué necesitas y prepararemos una solución para ti.</Dialog.Description>
        <div className="s27-review-note"><LockKeyhole size={16} /><span>Maqueta privada. El envío está desactivado.</span></div>
        <form className="s27-form" onSubmit={event => event.preventDefault()}>
          <label>Solución que te interesa<input aria-label="Solución que te interesa" readOnly value={service || 'Por definir con un técnico'} /></label>
          <label>Nombre<input name="nombre" autoComplete="off" placeholder="Tu nombre" /></label>
          <div className="s27-form-pair"><label>Teléfono<input type="tel" name="telefono" autoComplete="off" placeholder="Tu teléfono" /></label><label>Municipio<input name="municipio" autoComplete="off" placeholder="¿Dónde lo instalamos?" /></label></div>
          <label>¿Qué quieres proteger?<textarea name="necesidad" rows={3} placeholder="Vivienda, negocio, comunidad…" /></label>
          <button type="submit" disabled className="s27-button s27-button-red">Envío desactivado en la revisión</button>
          <p className="s27-small">Puedes revisar el recorrido. Los datos no se envían ni se guardan.</p>
        </form>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}

function Camarito() {
  const [open, setOpen] = useState(false);
  const [solution, setSolution] = useState('');
  const [space, setSpace] = useState('');
  const { openDrawer } = useLeadDrawer();
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location.pathname]);
  return <Dialog.Root open={open} onOpenChange={setOpen}>
    <Dialog.Trigger className="s27-camarito" aria-label="Abrir Camarito"><Aperture size={21} /><span>Camarito</span></Dialog.Trigger>
    <Dialog.Portal><Dialog.Overlay className="s27-overlay" />
      <Dialog.Content className="s27-dialog s27-guide-dialog">
        <div className="s27-dialog-top"><span className="s27-eyebrow"><Aperture size={17} /> Camarito</span><Dialog.Close className="s27-icon" aria-label="Cerrar Camarito"><X size={20} /></Dialog.Close></div>
        <Dialog.Title>Encuentra tu sistema.</Dialog.Title>
        <Dialog.Description>Dos decisiones sencillas para orientar tu consulta.</Dialog.Description>
        <fieldset><legend>¿Qué te interesa?</legend><div className="s27-choice-grid">{[['Cámaras',Camera],['Alarma Ajax',ShieldCheck]].map(([label,Icon]) => <button key={label} type="button" className={solution === label ? 'is-selected' : ''} aria-pressed={solution === label} onClick={() => setSolution(label)}><Icon size={24} />{label}</button>)}</div></fieldset>
        <fieldset><legend>¿Qué quieres proteger?</legend><div className="s27-choice-grid">{[['Vivienda',House],['Negocio',Building2],['Comunidad',Building2],['Parking',MapPin]].map(([label,Icon]) => <button key={label} type="button" className={space === label ? 'is-selected' : ''} aria-pressed={space === label} onClick={() => setSpace(label)}><Icon size={21} />{label}</button>)}</div></fieldset>
        <p className="s27-small">El equipo adecuado y el alcance de instalación se confirman con un técnico.</p>
        <button className="s27-button s27-button-red" disabled={!solution || !space} onClick={() => { setOpen(false); openDrawer(`${solution} · ${space}`); }}>Preparar mi consulta</button>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}

function PublicTracking() {
  useHubSpotTracking();
  return null;
}

export default function PrivateLayout({ children }) {
  const location = useLocation();
  const { open, openDrawer, closeDrawer, service } = useLeadDrawer();
  const isPublicPage = !['/AdminLeads', '/AreaClientes'].includes(location.pathname);
  useEffect(() => {
    const handleClick = (event) => handlePrivateQuoteLink(event, location.pathname, openDrawer, service);
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [openDrawer, location.pathname, service]);
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
    else {
      const timer = setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 80);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);
  return <div className="s27-site">
    {!IS_PRIVATE_REVIEW && <PublicTracking />}
    <a className="s27-skip" href="#contenido">Saltar al contenido</a>
    {isPublicPage && <Navigation />}
    <div id="contenido" className="s27-main-content" tabIndex={-1}>{children}</div>
    {IS_PRIVATE_REVIEW && <div className="s27-private-label"><LockKeyhole size={13} /><span>Revisión privada</span></div>}
    {isPublicPage && !open && <Camarito />}
    {IS_PRIVATE_REVIEW ? <PrivateQuote /> : <LeadFormDrawer open={open} service={service} onClose={closeDrawer} />}
  </div>;
}
