import React from 'react';
import Breadcrumbs from '@/components/landing/Breadcrumbs';
import AdvancedSEO from '@/components/seo/AdvancedSEO';
import CityLandingSEO from '@/components/seo/CityLandingSEO';
import CamerasBarcelonaGuide from '@/components/landing/CamerasBarcelonaGuide';
import { useLeadDrawer } from '@/context/LeadDrawerContext';
import { SystemShowcase } from './Products';
import Aftercare, { AFTERCARE_FAQS } from './Aftercare';

export default function ServiceShowroom({ type }) {
  const camera = type === 'cameras';
  const { openDrawer } = useLeadDrawer();
  const cameraSchema = {
    '@type': 'Service',
    '@id': 'https://alarmasenbarcelona.com/camaras-barcelona#service',
    name: 'Instalación de cámaras de seguridad en Barcelona',
    serviceType: 'Instalación de cámaras de seguridad y videovigilancia',
    provider: { '@id': 'https://alarmasenbarcelona.com/#business' },
    areaServed: { '@type': 'City', name: 'Barcelona' },
    url: 'https://alarmasenbarcelona.com/camaras-barcelona',
  };
  return <div className="s27-home">
    {camera ? <AdvancedSEO title="Instalación de Cámaras de Seguridad en Barcelona | CCTV" description="Instaladores de cámaras en Barcelona para comunidades, parkings, negocios y viviendas. CCTV Dahua y Hikvision. Solicita presupuesto a medida." canonicalUrl="https://alarmasenbarcelona.com/camaras-barcelona" schema={cameraSchema} /> : <CityLandingSEO path="/alarmas-barcelona" faqs={AFTERCARE_FAQS} />}
    <main><section className="s27-service-hero"><div className="s27-wrap"><Breadcrumbs items={[{ label: camera ? 'Cámaras' : 'Alarmas Ajax' }]} emitSchema={!camera} /><span className="s27-eyebrow">Instalación profesional · Barcelona</span><h1>{camera ? <>Cámaras de seguridad en Barcelona.<br /><span>Mira con tranquilidad.</span></> : <>Alarmas Ajax en Barcelona.<br /><span>La protección es tuya.</span></>}</h1><p>{camera ? '¿Qué necesitas vigilar? Para presupuestar tu instalación de CCTV en Barcelona, cuéntanos qué accesos quieres cubrir y si ya tienes cableado.' : 'Para elegir una alarma Ajax en Barcelona, empieza por las entradas de tu vivienda o negocio. Compara los kits en propiedad y revisa qué incluye la instalación.'}</p>
      <a className="s27-compare-link" href="#comparar-kits">{camera ? 'Comparar kits de cámaras' : 'Comparar kits Ajax'} ↓</a>
    </div></section><SystemShowcase type={type} standalone />{camera && <CamerasBarcelonaGuide showQuoteActions={false} onRequestQuote={() => openDrawer("Cámaras de seguridad en Barcelona")} />}<Aftercare /></main>
  </div>;
}
