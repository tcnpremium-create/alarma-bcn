import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Check, X, Plus, Camera, Smartphone, HardDrive, ShieldCheck } from 'lucide-react';
import { CAMERA_KITS, PRICE_DISCLAIMER } from '@/data/cameraKits';
import { ALARM_KITS } from '@/data/alarmKits';
import { useLeadDrawer } from '@/context/LeadDrawerContext';

export const CAMERA_IMAGE = '/images/camaras-variedad-exterior.webp';
const deviceInfo = {
  'Central Hub': 'El centro de control que conecta los dispositivos de tu alarma.',
  'Detector de movimiento': 'Detecta movimiento en el interior. Este detector no incorpora cámara.',
  'Contacto magnético': 'Controla la apertura de la puerta donde se instala.',
  'Mando': 'Arma y desarma el sistema de forma sencilla.',
  'Sirena interior': 'Emite el aviso sonoro dentro del espacio protegido.',
  'MotionCam': 'Aporta verificación por imagen. Incluido en la configuración Profesional / Empresa.',
};

export function Price({ kit, compact = false }) {
  return <div className={`s27-price ${compact ? 'is-compact' : ''}`}>
    {kit.isFrom && <span className="s27-price-from">Desde</span>}
    <span className="s27-price-value">{kit.price}<span> €</span></span><span className="s27-price-tax">+ IVA</span>
  </div>;
}

export function KitDetails({ kit, onSelect }) {
  return <div className="s27-kit-details">
    <div className="s27-kit-heading"><div><span className="s27-eyebrow">{kit.cameras || 'Sistema en propiedad'}</span><h3>{kit.title}</h3></div><Price kit={kit} compact /></div>
    <p>{kit.description || kit.subtitle}</p>
    <ul className="s27-included">{kit.items.filter(item => !item.includes('Grado 2')).map(item => <li key={item}><Check size={17} />{item.replace('Instalación certificada incluida', 'Instalación y puesta en marcha incluidas')}</li>)}</ul>
    {kit.id === 'hogar' && <p className="s27-small">Sistema en propiedad. Conexión a central receptora opcional y contratada por separado.</p>}
    {kit.storageNote && <p className="s27-small">{kit.storageNote}</p>}
    {kit.expandNote?.map(note => <p className="s27-small" key={note}>{note}</p>)}
    {kit.isFrom && <p className="s27-small">{PRICE_DISCLAIMER}</p>}
    <button className="s27-button s27-button-dark" onClick={() => onSelect(kit)}>Me interesa este kit</button>
  </div>;
}

export function KitDialog({ type, onClose }) {
  const { openDrawer } = useLeadDrawer();
  const cameras = type === 'cameras';
  const kits = cameras ? CAMERA_KITS : ALARM_KITS;
  return <Dialog.Root open={Boolean(type)} onOpenChange={value => !value && onClose()}>
    <Dialog.Portal><Dialog.Overlay className="s27-overlay" /><Dialog.Content className="s27-dialog s27-kit-dialog">
      <div className="s27-dialog-top"><span className="s27-eyebrow">Tu sistema, al detalle</span><Dialog.Close className="s27-icon" aria-label="Cerrar kits"><X size={20} /></Dialog.Close></div>
      <Dialog.Title>{cameras ? 'Cámaras de seguridad' : 'Alarmas Ajax'}</Dialog.Title>
      <Dialog.Description>Compara qué incluye cada configuración.</Dialog.Description>
      <Tabs.Root defaultValue={kits[0].id} key={type}><Tabs.List className="s27-kit-tabs" aria-label="Elige un kit">{kits.map(kit => <Tabs.Trigger key={kit.id} value={kit.id}>{kit.cameras || (kit.id === 'hogar' ? 'Hogar' : kit.id === 'negocio' ? 'Vivienda / Negocio' : 'Empresa')}</Tabs.Trigger>)}</Tabs.List>
        {kits.map(kit => <Tabs.Content key={kit.id} value={kit.id}><KitDetails kit={kit} onSelect={selected => { onClose(); openDrawer(`${cameras ? 'Cámaras' : 'Alarma Ajax'} · ${selected.title}`); }} /></Tabs.Content>)}
      </Tabs.Root>
    </Dialog.Content></Dialog.Portal>
  </Dialog.Root>;
}

export function AjaxDevices({ kit = ALARM_KITS[0], large = false }) {
  const [selected, setSelected] = useState(0);
  const reduce = useReducedMotion();
  const index = Math.min(selected, kit.photos.length - 1);
  const device = kit.photos[index];
  return <div className={`s27-ajax-devices ${large ? 'is-large' : ''}`}>
    <div className="s27-device-stage">
      <span className="s27-stage-label">AJAX SYSTEMS</span>
      <AnimatePresence mode="wait" initial={false}><motion.img key={device.img} src={device.img} alt={device.label} width={640} height={640} initial={{ opacity: 0, x: reduce ? 0 : 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduce ? 0 : -14 }} transition={{ duration: .22 }} /></AnimatePresence>
      <div className="s27-device-caption" aria-live="polite"><h3>{device.qty ? `${device.qty} × ` : ''}{device.label}</h3><p>{deviceInfo[device.label]}</p></div>
    </div>
    <div className="s27-device-rail" aria-label="Explora los dispositivos">{kit.photos.map((photo, i) => <button key={photo.img} aria-pressed={i === index} onClick={() => setSelected(i)} aria-label={`Ver ${photo.label}`}><img src={photo.img} alt="" width={64} height={64} loading="lazy" /><span>{photo.label.replace('Detector de movimiento','Detector').replace('Contacto magnético','Contacto').replace('Central Hub','Hub').replace('Sirena interior','Sirena')}</span></button>)}</div>
  </div>;
}

function CameraStory() {
  const [step, setStep] = useState('view');
  const copy = { view: ['Mira lo que importa.', 'Define con nosotros los accesos y zonas que quieres ver. La ubicación de cada cámara es parte del proyecto.'], save: ['Las imágenes, en tu equipo.', 'Grabador y disco duro local. La duración de las grabaciones se dimensiona según calidad, número de cámaras y capacidad.'], mobile: ['Consulta desde el móvil.', 'Configuramos el acceso remoto y te enseñamos a utilizarlo. Funciones y compatibilidad según el equipo instalado.'] };
  return <div className="s27-camera-story">
    <div className="s27-camera-photo"><img src={CAMERA_IMAGE} alt="Tipos de cámaras de seguridad exterior; imagen de referencia del catálogo" width={1024} height={537} loading="lazy" /><span>Imagen orientativa de distintos modelos CCTV</span></div>
    <Tabs.Root value={step} onValueChange={setStep}><Tabs.List className="s27-story-tabs" aria-label="Cómo funciona la videovigilancia">{[['view',Camera,'Ver'],['save',HardDrive,'Grabar'],['mobile',Smartphone,'Consultar']].map(([value,Icon,label]) => <Tabs.Trigger value={value} key={value}><Icon size={20} />{label}</Tabs.Trigger>)}</Tabs.List>{Object.entries(copy).map(([value, content]) => <Tabs.Content key={value} value={value} className="s27-story-copy"><h3>{content[0]}</h3><p>{content[1]}</p></Tabs.Content>)}</Tabs.Root>
  </div>;
}

export function SystemShowcase({ type, standalone = false }) {
  const cameras = type === 'cameras';
  const kits = cameras ? CAMERA_KITS : ALARM_KITS;
  const [kitId, setKitId] = useState(kits[0].id);
  const kit = kits.find(item => item.id === kitId) || kits[0];
  const { openDrawer } = useLeadDrawer();
  return <section className={`s27-system s27-section ${cameras ? 's27-camera-system' : 's27-alarm-system'}`} id={cameras ? 'camaras' : 'alarmas'}>
    <div className="s27-wrap">
      <div className="s27-section-heading"><div><span className="s27-eyebrow">{cameras ? 'Videovigilancia' : 'Ecosistema Ajax'}</span><h2>{cameras ? <>La tranquilidad de<br />poder verlo.</> : <>Tu alarma.<br />Tuya de verdad.</>}</h2></div><p>{cameras ? 'Elige una base. Adaptamos la instalación a tu vivienda, negocio o comunidad.' : 'Protección en propiedad, control desde la app y un equipo que se adapta a tu espacio.'}</p></div>
      <div className="s27-system-grid">
        {cameras ? <CameraStory /> : <AjaxDevices kit={kit} large />}
        <div className="s27-system-config" id={standalone ? "comparar-kits" : undefined}><Tabs.Root value={kitId} onValueChange={setKitId}><Tabs.List className="s27-kit-tabs" aria-label={cameras ? 'Kits de cámaras' : 'Kits de alarma'}>{kits.map(item => <Tabs.Trigger value={item.id} key={item.id}>{cameras ? item.cameras : item.id === 'hogar' ? 'Hogar' : item.id === 'negocio' ? 'Negocio' : 'Empresa'}</Tabs.Trigger>)}</Tabs.List><Tabs.Content value={kitId}><KitDetails kit={kit} onSelect={selected => openDrawer(`${cameras ? 'Cámaras' : 'Alarma Ajax'} · ${selected.title}`)} /></Tabs.Content></Tabs.Root></div>
      </div>
      {!standalone && <div className="s27-section-link"><Link to={cameras ? '/camaras-barcelona' : '/alarmas-barcelona'}>{cameras ? 'Explorar cámaras en Barcelona' : 'Conocer las alarmas Ajax'} <Plus size={18} /></Link><span><ShieldCheck size={16} />Instalación y configuración profesional</span></div>}
    </div>
  </section>;
}
