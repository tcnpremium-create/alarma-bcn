import React from "react";
import CityLandingTemplate from "../components/landing/CityLandingTemplate";


export default function AlarmasSabadell() {
  return (
    <CityLandingTemplate
      city="Sabadell"
      seoPath="/alarmas-sabadell"
      intro="Instalamos alarmas Ajax en Sabadell. En un piso revisamos la puerta y los accesos desde balcones o terrazas. En un local también valoramos el almacén y las entradas de servicio. Indica qué zonas quieres proteger para ajustar el presupuesto."
      lat={41.5432}
      lng={2.1094}
      zones={["Centre", "Gràcia", "Creu Alta", "Can Puiggener", "La Concòrdia", "Can Oriac", "Torre-romeu", "Can Llong", "Castellarnau", "Can Feu", "Can Rull", "Terrassa"]}
    />
  );
}