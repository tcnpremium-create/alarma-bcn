import { getServiceForPath } from "./serviceByPath.js";

// Guía local: usa el catálogo y el formulario de la web. No crea conversaciones,
// no guarda respuestas ni solicita datos personales.
export const camaritoServices = [
  { id: "cameras", label: "Cámaras CCTV", detail: "Ver y revisar lo que ocurre", path: "/camaras-barcelona" },
  { id: "alarms", label: "Alarmas Ajax", detail: "Recibir avisos de intrusión", path: "/alarmas-barcelona" },
  { id: "intercom", label: "Videoporteros", detail: "Ver quién llama a la puerta", path: "/videoporteros" },
  { id: "access", label: "Control de accesos", detail: "Gestionar quién puede entrar", path: "/control-accesos" },
];

export const camaritoPlaces = [
  { id: "home", label: "Vivienda", resultLabel: "tu vivienda", detail: "Piso, casa o segunda residencia" },
  { id: "business", label: "Negocio", resultLabel: "tu negocio", detail: "Local, oficina o nave" },
  { id: "community", label: "Comunidad", resultLabel: "tu comunidad", detail: "Portal y zonas compartidas" },
  { id: "parking", label: "Parking", resultLabel: "tu parking", detail: "Entradas y zonas de paso" },
];

const guidance = {
  cameras: {
    home: ["Entradas y zonas que quieres supervisar.", "Consulta desde el móvil y necesidades de grabación."],
    business: ["Accesos, zonas de atención y espacios de trabajo.", "Horarios y personas que necesitan consultar las imágenes."],
    community: ["Accesos y zonas comunes que necesita cubrir la comunidad.", "Ubicación de las cámaras y personas autorizadas a consultar las imágenes."],
    parking: ["Entradas, salidas y zonas de circulación.", "Iluminación, recorrido del cableado y necesidades de grabación."],
  },
  alarms: {
    home: ["Puertas, ventanas y estancias que quieres proteger.", "Uso habitual o segunda residencia y recepción de avisos."],
    business: ["Accesos, horarios de apertura y zonas de trabajo.", "Personas que gestionarán la alarma y recibirán los avisos."],
    community: ["Espacios comunes que necesitan protección.", "Responsables y horarios de uso para definir la instalación."],
    parking: ["Accesos y espacios cerrados que quieres proteger.", "Circulación habitual y personas que recibirán los avisos."],
  },
  intercom: {
    home: ["Puerta de entrada y puntos desde los que quieres atender.", "Instalación existente y funciones que necesitas."],
    business: ["Entrada de visitantes, proveedores y personal.", "Puesto desde el que se atenderá y apertura de la puerta."],
    community: ["Número de viviendas y estado de la instalación actual.", "Placa exterior, monitores y acceso al portal."],
    parking: ["Punto de entrada y atención de visitas.", "Sistema actual de apertura y ubicación del puesto de atención."],
  },
  access: {
    home: ["Puertas y usuarios que necesitan acceso.", "Compatibilidad con la cerradura y la instalación actual."],
    business: ["Usuarios, puertas y zonas de acceso restringido.", "Horarios y permisos que necesita cada grupo."],
    community: ["Portales, zonas comunes y usuarios autorizados.", "Gestión de altas, bajas y permisos de acceso."],
    parking: ["Entradas, salidas y usuarios del parking.", "Compatibilidad con la puerta o barrera existente."],
  },
};

export function getCamaritoRecommendation(serviceId, placeId) {
  const service = camaritoServices.find((item) => item.id === serviceId);
  const place = camaritoPlaces.find((item) => item.id === placeId);
  if (!service || !place) return null;

  return {
    title: `${service.label} para ${place.resultLabel}`,
    service,
    place,
    formService: getServiceForPath(service.path),
    points: guidance[service.id][place.id],
  };
}
