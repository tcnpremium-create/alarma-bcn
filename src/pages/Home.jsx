import React, { useState } from "react";
import Navbar from "../components/landing/Navbar";
import HeroProf from "../components/landing/HeroProf";
import HomeSectionNav27 from "../components/landing/HomeSectionNav27";
import AdvancedSEO from "../components/seo/AdvancedSEO";
import HomeCamerasBlock from "../components/landing/HomeCamerasBlock";
import HomeAlarmsBlock from "../components/landing/HomeAlarmsBlock";
import HomeExperience27, { HomeFooter27 } from "../components/landing/HomeExperience27";
import { useLeadDrawer } from "@/context/LeadDrawerContext";

export default function Home() {
  const { openDrawer } = useLeadDrawer();
  const [selectedService, setSelectedService] = useState("");
  const chooseKit = (service) => {
    setSelectedService(service);
    openDrawer(service);
  };
  return (
    <div className="min-h-screen home2027">
      {/* Mantener title/description: ver docs/SEO-DECISIONES.md. */}
      <AdvancedSEO
        title="Instaladores de Alarmas y Cámaras en Barcelona | Premium Tech"
        description="Empresa instaladora de alarmas Ajax y cámaras de seguridad en Barcelona. Protegemos viviendas, negocios y comunidades. Presupuesto gratis: 638 10 99 47."
        keywords="cámaras de seguridad Barcelona, videovigilancia Barcelona, instalación de cámaras Barcelona, alarmas Barcelona, alarmas AJAX Barcelona, sistemas CCTV Barcelona"
        canonicalUrl="https://alarmasenbarcelona.com"
      />
      <Navbar quoteService={selectedService} />
      <main>
        <HeroProf onSelectService={setSelectedService} />
        <HomeSectionNav27 onSelectService={setSelectedService} />
        <HomeCamerasBlock onOpenModal={chooseKit} />
        <HomeAlarmsBlock onOpenModal={chooseKit} />
        <HomeExperience27 />
      </main>
      <HomeFooter27 />
    </div>
  );
}
