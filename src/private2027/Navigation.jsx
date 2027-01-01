import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useLeadDrawer } from '@/context/LeadDrawerContext';
import { getServiceForPath } from '@/lib/serviceByPath';

const links = [['Cámaras','/camaras-barcelona'],['Alarmas Ajax','/alarmas-barcelona'],['Videoporteros','/videoporteros'],['Control de accesos','/control-accesos'],['Cerraduras','/cerraduras'],['Redes','/redes-informaticas'],['Sonorización','/sonorizacion'],['Tecnología','/tecnologia'],['Blog','/Blog'],['Contacto','/Contact']];

export function Brand({ light = true }) {
  return <Link to="/" className="s27-brand" aria-label="Premium Tech Security, inicio"><img src={`/images/logo-premium-${light ? 'blanco' : 'negro'}.webp`} alt="Premium Tech Security" width="1024" height="683" /></Link>;
}

export default function Navigation() {
  const [mobile, setMobile] = useState(false);
  const [more, setMore] = useState(false);
  const { pathname } = useLocation();
  const { openDrawer } = useLeadDrawer();
  useEffect(() => { setMobile(false); setMore(false); }, [pathname]);
  return <header className="s27-nav">
    <div className="s27-nav-inner"><Brand />
      <nav className="s27-desktop-nav" aria-label="Menú principal">
        {links.slice(0,2).map(([label,href]) => <Link key={href} to={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}
        <div className="s27-more" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMore(false); }} onKeyDown={event => { if (event.key === 'Escape') setMore(false); }}>
          <button aria-expanded={more} aria-controls="s27-more-menu" onClick={() => setMore(value => !value)}>Más soluciones <ChevronDown size={14} /></button>
          {more && <div id="s27-more-menu" className="s27-mega">{links.slice(2,7).map(([label,href]) => <Link key={href} to={href}>{label}</Link>)}</div>}
        </div>
        <Link to="/SobreNosotros">Premium</Link>
      </nav>
      <div className="s27-nav-actions">{pathname === '/' && typeof window === 'undefined'
        ? <a className="s27-button s27-button-red s27-budget" href="/Contact">Presupuesto</a>
        : <button className="s27-button s27-button-red s27-budget" onClick={() => openDrawer(getServiceForPath(pathname) || '')}>Presupuesto</button>}
        <Dialog.Root open={mobile} onOpenChange={setMobile}>
          <Dialog.Trigger className="s27-icon s27-menu-trigger" aria-label="Abrir menú"><Menu size={23} /></Dialog.Trigger>
          <Dialog.Portal><Dialog.Overlay className="s27-overlay" /><Dialog.Content className="s27-dialog s27-menu-dialog">
            <div className="s27-dialog-top"><Dialog.Title>Explora Premium</Dialog.Title><Dialog.Close className="s27-icon" aria-label="Cerrar menú"><X size={22} /></Dialog.Close></div>
            <Dialog.Description className="s27-small">Seguridad, tecnología y asistencia.</Dialog.Description>
            <nav aria-label="Menú móvil"><Link to="/" onClick={() => setMobile(false)}>Inicio</Link>{links.map(([label,href]) => <Link key={href} to={href} onClick={() => setMobile(false)}>{label}</Link>)}</nav>
          </Dialog.Content></Dialog.Portal>
        </Dialog.Root>
      </div>
    </div>
  </header>;
}
