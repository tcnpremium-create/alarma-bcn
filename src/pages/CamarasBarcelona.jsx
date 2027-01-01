import { SHOWROOM_2027 } from '@/lib/showroom2027';
import ServiceShowroom from '@/private2027/ServiceShowroom';
import React from "react";
import CameraCityTemplate from "../components/landing/CameraCityTemplate";

export default function CamarasBarcelona() {
  if (SHOWROOM_2027) return <ServiceShowroom type="cameras" />;
  return (
    <CameraCityTemplate
      city="Barcelona"
      seoTitle="Instalación de Cámaras de Seguridad en Barcelona | CCTV"
      seoDescription="Instaladores de cámaras en Barcelona para comunidades, parkings, negocios y viviendas. CCTV Dahua y Hikvision. Solicita presupuesto a medida."
      seoPath="/camaras-barcelona"
      intro="Instalamos cámaras de seguridad en Barcelona para parkings, comunidades de vecinos, comercios y viviendas. Diseñamos el recorrido del cableado, protegemos los equipos según el entorno y configuramos la grabación local NVR y el acceso desde el móvil. Presupuesto personalizado sin compromiso."
    />
  );
}