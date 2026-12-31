import React from "react";
import { Helmet } from "react-helmet-async";
import { businessStats } from "@/lib/businessStats";
import { IS_PRIVATE_REVIEW } from "@/lib/privateReview";

const SITE_URL = "https://alarmasenbarcelona.com";
// Logo alojado localmente (antes en Supabase Storage externo — se traía
// con cache-control: no-cache, por lo que cada carga dependía de una
// petición cross-origin nueva; alojarlo en el propio dominio la elimina).
const LOGO_URL = `${SITE_URL}/images/logo-premium-negro.png`;
const OG_IMAGE = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995a701232755a2d5e24b39/0a79ea220_UNETEALIMPERIO1.png";

export default function AdvancedSEO({
  title = "Alarmas Barcelona | Instalación Sistemas Seguridad Catalunya",
  description = "Empresa líder en instalación de alarmas en Barcelona y Catalunya. Sistemas AJAX, cámaras 4K Hikvision, respuesta 24/7. Presupuesto gratis. Llama al 638 10 99 47.",
  keywords = "alarmas Barcelona, sistemas seguridad Barcelona, alarmas hogar, alarmas negocios, AJAX alarmas, cámaras seguridad, instalación alarmas Catalunya, videovigilancia Barcelona",
  ogImage = OG_IMAGE,
  canonicalUrl,
  type = "website",
  // Nodo(s) schema.org extra específicos de la página (objeto o array),
  // añadidos al mismo @graph. Varias páginas (Cerraduras, Sonorización,
  // Redes, Control de Accesos, Mantenimiento) ya pasaban esta prop
  // esperando que se usara — AdvancedSEO no la leía, así que ese schema
  // específico de servicio se perdía en silencio y esas páginas solo
  // emitían el LocalBusiness/WebSite/Organization genérico.
  schema = null,
  includeLocalBusiness = true,
  serviceArea = null,
}) {
  const canonical = canonicalUrl || SITE_URL;
  const extraNodes = schema ? (Array.isArray(schema) ? schema : [schema]) : [];
  // Los templates de servicio ya aportan su propio Service con @id de la URL.
  // Sin esta comprobación, las páginas fuera de Barcelona emiten dos Service
  // diferentes con el mismo @id, lo que deja el marcado ambiguo para Google.
  const hasExplicitService = extraNodes.some((node) => {
    const types = Array.isArray(node?.["@type"]) ? node["@type"] : [node?.["@type"]];
    return types.includes("Service");
  });

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      ...(includeLocalBusiness ? [{
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#business`,
        "name": "Premium Tech Security",
        "alternateName": "Alarmas Barcelona - Premium Tech Security",
        "description": `Empresa especializada en la instalación profesional de alarmas, cámaras de seguridad, videoporteros y control de accesos en Barcelona y toda Catalunya. ${businessStats.experienceText}. Técnicos certificados AJAX e Hikvision.`,
        "image": ogImage,
        "logo": LOGO_URL,
        "url": SITE_URL,
        "telephone": businessStats.gbpPhone,
        "contactPoint": { "@type": "ContactPoint", "telephone": "+34638109947", "contactType": "sales", "areaServed": "ES", "availableLanguage": ["Spanish", "Catalan"] },
        "email": "tcnpremium@gmail.com",
        "priceRange": "€€",
        "currenciesAccepted": "EUR",
        "paymentAccepted": "Efectivo, Tarjeta, Transferencia",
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
        "hasMap": businessStats.mapsUrl,
        "areaServed": [
          { "@type": "City", "name": "Barcelona" },
          { "@type": "City", "name": "Badalona" },
          { "@type": "City", "name": "Hospitalet de Llobregat" },
          { "@type": "City", "name": "Sabadell" },
          { "@type": "City", "name": "Terrassa" },
          { "@type": "City", "name": "Mataró" },
          { "@type": "City", "name": "Sant Cugat del Vallès" },
          { "@type": "City", "name": "Cornellà de Llobregat" },
          { "@type": "AdministrativeArea", "name": "Catalunya" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Servicios de Seguridad",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Instalación de Alarmas AJAX",
                "description": "Sistemas de alarma inalámbricos AJAX con certificación Grado 2, detectores inmunes a mascotas y conexión opcional a CRA"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Videovigilancia Hikvision 4K",
                "description": "Cámaras IP Full HD y 4K con visión nocturna ColorVu, IA y acceso remoto"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Control de Accesos Biométrico",
                "description": "Sistemas RFID, huella dactilar y reconocimiento facial para empresas y comunidades"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Videoporteros IP",
                "description": "Videoporteros con pantalla táctil 7 pulgadas, apertura remota desde smartphone"
              }
            }
          ]
        },
        "knowsAbout": [
          "Alarmas para hogar",
          "Alarmas para negocios",
          "Cámaras de seguridad",
          "Videovigilancia IP",
          "Control de accesos",
          "Videoporteros",
          "Domótica",
          "AJAX Systems",
          "Hikvision",
          "Seguridad electrónica Barcelona"
        ],
        "sameAs": [
          "https://www.instagram.com/premiumtechsecurity",
          "https://www.facebook.com/p/Alarmas-en-barcelona-premium-100086091741859/"
        ]
      }] : (hasExplicitService ? [] : [{
        "@type": "Service",
        "@id": `${canonical}#service`,
        "name": title,
        "description": description,
        "serviceType": title,
        "provider": { "@id": `${SITE_URL}/#organization` },
        "areaServed": serviceArea || "Catalunya"
      }])),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "Alarmas Barcelona - Premium Tech Security",
        "description": "Portal de referencia en instalación de alarmas y sistemas de seguridad en Barcelona y Catalunya",
        "publisher": { "@id": `${SITE_URL}/#organization` },
        "inLanguage": "es-ES"
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "Premium Tech Security",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": LOGO_URL,
          "width": 400,
          "height": 400
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+34638109947",
          "contactType": "customer service",
          "areaServed": "ES",
          "availableLanguage": ["Spanish", "Catalan"]
        },
        "sameAs": [
          "https://www.instagram.com/premiumtechsecurity",
          "https://www.facebook.com/p/Alarmas-en-barcelona-premium-100086091741859/"
        ]
      },
      ...extraNodes
    ]
  };

  // Breadcrumb real de la URL canónica: la home tiene un nivel, las fichas dos.
  // Antes todas las páginas emitían únicamente "Inicio", aunque su URL
  // fuera /camaras-barcelona, /alarmas-sabadell, etc.
  const isHomepage = new URL(canonical).pathname === "/";
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Inicio",
      "item": SITE_URL
    }
  ];
  if (!isHomepage) {
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 2,
      "name": title.split("|")[0].trim(),
      "item": canonical
    });
  }
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbItems
  };

  return (
    <Helmet>
      <html lang="es" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="Alarmas Barcelona - Premium Tech Security" />
      <meta property="og:locale" content="es_ES" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* Mobile */}
      <meta name="theme-color" content="#E63946" />
      
      {/* Geo Tags */}
      <meta name="geo.region" content="ES-CT" />
      <meta name="geo.placename" content={serviceArea || "Barcelona"} />
      
      {/* Robots */}
      <meta name="robots" content={IS_PRIVATE_REVIEW ? "noindex, nofollow, noarchive" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"} />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbData)}
      </script>
    </Helmet>
  );
}
