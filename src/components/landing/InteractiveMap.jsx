import React, { lazy, Suspense, useEffect, useState } from "react";
import { MapPin } from "lucide-react";

// Leaflet reads window while its module loads. Defer only the interactive map;
// the server still renders the real service area and an accessible map link.
const InteractiveMapClient = lazy(() => import("./InteractiveMapClient"));

function ServiceArea() {
  return (
    <div className="w-full h-full min-h-[400px] rounded-2xl border-4 border-white bg-slate-950 text-white flex flex-col items-center justify-center gap-4 p-8 text-center">
      <MapPin className="w-9 h-9 text-red-500" aria-hidden="true" />
      <p className="text-xl font-semibold">Barcelona y área metropolitana</p>
      <p>Instalación de alarmas, cámaras y sistemas de seguridad.</p>
      <a className="underline underline-offset-4" href="https://www.google.com/maps/dir/?api=1&destination=Barcelona,Spain" target="_blank" rel="noopener noreferrer">Consultar zona de servicio en Google Maps</a>
    </div>
  );
}

export default function InteractiveMap() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return <ServiceArea />;
  return <Suspense fallback={<ServiceArea />}><InteractiveMapClient /></Suspense>;
}
