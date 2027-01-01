import React from "react";
import { Helmet } from "react-helmet-async";
import { ALARM_KITS } from "@/data/alarmKits";
import { businessStats } from "@/lib/businessStats";
import { IS_PRIVATE_REVIEW } from "@/lib/privateReview";

// lowPrice/highPrice del JSON-LD se calculan desde la fuente única de
// datos en vez de hardcodearse aquí — así nunca vuelven a quedar
// desincronizados de un cambio de precio en alarmKits.js.
const ALARM_PRICES = ALARM_KITS.map((k) => Number(k.price.replace(".", "")));
const ALARM_LOW_PRICE = String(Math.min(...ALARM_PRICES));
const ALARM_HIGH_PRICE = String(Math.max(...ALARM_PRICES));

const SEO_DATA = {
  "/alarmas-barcelona": {
    title: "Empresa de Alarmas en Barcelona | Instalación Ajax sin Cuotas",
    description: `Instaladores de alarmas Ajax en Barcelona para hogares, negocios y comunidades. Kits desde ${ALARM_LOW_PRICE} € + IVA con instalación. CRA opcional. Presupuesto gratis.`,
    keywords: "alarmas Barcelona, cámaras seguridad Barcelona, instalación alarmas Barcelona, empresa seguridad Barcelona, AJAX Barcelona, Hikvision Barcelona",
    canonical: "https://alarmasenbarcelona.com/alarmas-barcelona"
  },
  "/alarmas-girona": {
    title: "Alarmas y Cámaras de Seguridad Girona | Premium Tech",
    description: "Alarmas de seguridad en Girona. Sin cuotas mensuales. Alertas en tu móvil en tiempo real. Instalación profesional certificada. Tel: 638 10 99 47",
    keywords: "alarmas Girona, cámaras seguridad Girona, instalación alarmas Girona, videovigilancia Girona, seguridad Costa Brava",
    canonical: "https://alarmasenbarcelona.com/alarmas-girona"
  },
  "/alarmas-tarragona": {
    title: "Alarmas y Videovigilancia Tarragona | Premium Tech",
    description: "Instalación alarmas seguridad Tarragona. Ajax Systems. Sin cuotas. Conexión a CRA opcional. Presupuesto gratis sin compromiso. Tel: 638 10 99 47",
    keywords: "alarmas Tarragona, cámaras seguridad Tarragona, instalación alarmas Tarragona, videovigilancia Tarragona, seguridad Tarragona",
    canonical: "https://alarmasenbarcelona.com/alarmas-tarragona"
  },
  "/alarmas-lleida": {
    title: "Alarmas y Cámaras de Seguridad Lleida | Premium Tech",
    description: "Alarmas de seguridad en Lleida sin cuotas mensuales. Ajax Hub. Alertas en tu móvil en tiempo real. Instalación incluida. Presupuesto gratis. Tel: 638 10 99 47",
    keywords: "alarmas Lleida, cámaras seguridad Lleida, instalación alarmas Lleida, videovigilancia Lleida, seguridad Lleida",
    canonical: "https://alarmasenbarcelona.com/alarmas-lleida"
  },
  "/alarmas-sabadell": {
    title: "Instaladores de Alarmas en Sabadell | Ajax sin Cuotas",
    description: "Instalación de alarmas Ajax en Sabadell y Vallès Occidental para viviendas, negocios y comunidades. Sin cuotas obligatorias; CRA opcional. Presupuesto gratis.",
    keywords: "alarmas Sabadell, cámaras seguridad Sabadell, instalación alarmas Sabadell, videovigilancia Sabadell, seguridad Vallès Occidental",
    canonical: "https://alarmasenbarcelona.com/alarmas-sabadell"
  }
};

const ALARM_FAQS = [
  { q: "¿Cuánto tiempo tarda la instalación de una alarma Ajax?", a: "Una instalación residencial estándar se completa en 3-4 horas. Al ser 100% inalámbrica, no requiere obra ni canaletas. Instalaciones de oficinas o comunidades pueden requerir 1 día." },
  { q: "¿Necesito línea de teléfono fija?", a: "No necesitas una línea fija. Los canales de comunicación disponibles dependen del modelo de Hub. El respaldo por red móvil requiere una SIM y un servicio de datos configurados; te indicamos las conexiones incluidas en tu presupuesto." },
  { q: "¿Qué pasa si cortan la luz?", a: "La central dispone de batería de respaldo y los detectores inalámbricos funcionan con pilas. La autonomía depende del modelo, la configuración y las condiciones de uso; confirmamos estos datos para los equipos de tu instalación." },
  { q: "¿Incluye servicio de CRA (Central Receptora de Alarmas)?", a: "Tienes dos opciones y decides tú. Sin conexión a CRA: la alarma te avisa en el móvil y suena la sirena, sin cuotas. Con conexión a CRA: una central receptora homologada vigila el sistema; es un servicio opcional que se contrata aparte y no está incluido en el precio. Instalamos las dos; te lo explicamos sin compromiso al hacer el presupuesto." },
  { q: "¿Puedo controlar la alarma desde el móvil?", a: "Sí, mediante la app oficial Ajax Systems para iOS y Android puedes armar, desarmar y consultar avisos e historial. La verificación por imagen requiere detectores MotionCam y una central compatible. El kit Alarma Hogar incluye un detector sin cámara." },
  { q: "¿Qué diferencia hay entre alarma inalámbrica Ajax y sistemas cableados?", a: "Los detectores inalámbricos se comunican por radio con la central y reducen el cableado de la instalación. La central necesita alimentación y los canales de comunicación adecuados. Las ampliaciones y conexiones disponibles dependen de los equipos elegidos." },
  { q: "¿Son los sistemas Ajax compatibles con comunidades de vecinos?", a: "Sí, podemos estudiar una configuración para los accesos o zonas que necesite proteger la comunidad. La capacidad de dispositivos, grupos y usuarios depende del modelo de central; la elección se realiza tras valorar el edificio." },
];

export default function CityLandingSEO({ path, faqs = ALARM_FAQS }) {
  const seo = SEO_DATA[path];
  const isBarcelona = path === "/alarmas-barcelona";
  if (!seo) return null;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      ...(isBarcelona ? [{
        "@type": "LocalBusiness",
        "@id": "https://alarmasenbarcelona.com/#business",
        "name": "Premium Tech Security",
        "description": seo.description,
        "url": seo.canonical,
        "telephone": businessStats.gbpPhone,
        "contactPoint": { "@type": "ContactPoint", "telephone": "+34638109947", "contactType": "sales", "areaServed": "ES", "availableLanguage": ["Spanish", "Catalan"] },
        "email": "tcnpremium@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Carrer de Coll i Vehí, 141",
          "addressLocality": "Barcelona",
          "addressRegion": "Catalunya",
          "postalCode": "08026",
          "addressCountry": "ES"
        },
        "openingHoursSpecification": businessStats.openingHoursSpecification,
        "geo": businessStats.geo,
        "priceRange": "€€",
        "hasMap": businessStats.mapsUrl,
        "sameAs": [
          "https://www.instagram.com/premiumtechsecurity",
          "https://www.facebook.com/p/Alarmas-en-barcelona-premium-100086091741859/"
        ]
      }] : [{
        "@type": "Service",
        "@id": `${seo.canonical}#service`,
        "name": seo.title,
        "serviceType": "Instalación de alarmas y sistemas de seguridad",
        "description": seo.description,
        "provider": { "@id": "https://alarmasenbarcelona.com/#organization" },
        "areaServed": { "@type": "City", "name": path === "/alarmas-girona" ? "Girona" : path === "/alarmas-tarragona" ? "Tarragona" : path === "/alarmas-lleida" ? "Lleida" : "Sabadell" }
      }]),
      {
        "@type": "Service",
        "name": "Instalación de Sistemas de Alarma Ajax",
        "serviceType": "Instalación de Alarmas de Seguridad Profesional",
        "description": "Instalación de sistemas de alarma Ajax inalámbricos certificados. Alertas en tiempo real en tu móvil.",
        "provider": { "@id": "https://alarmasenbarcelona.com/#organization" },
        "areaServed": ["Barcelona", "Girona", "Tarragona", "Lleida", "Sabadell", "Catalunya"],
        "offers": { "@type": "AggregateOffer", "lowPrice": ALARM_LOW_PRICE, "highPrice": ALARM_HIGH_PRICE, "priceCurrency": "EUR", "offerCount": String(ALARM_KITS.length) }
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
      }
    ]
  };

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords} />
      <link rel="canonical" href={seo.canonical} />
      {IS_PRIVATE_REVIEW && <meta name="robots" content="noindex, nofollow, noarchive" />}
      <meta property="og:image" content="https://alarmasenbarcelona.com/images/ajax-hero-dispositivos.jpeg" />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={seo.canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="es_ES" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
}

export { SEO_DATA };
