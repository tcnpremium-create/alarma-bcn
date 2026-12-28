import React, { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Building2, Camera, Check, ChevronRight, DoorOpen, House, KeyRound, MessageCircle, ParkingSquare, Phone, RotateCcw, ShieldCheck, Store, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLeadDrawer } from "@/context/LeadDrawerContext";
import { camaritoPlaces, camaritoServices, getCamaritoRecommendation } from "@/lib/camaritoGuide";
import { getWhatsappMessage } from "@/lib/serviceByPath";
import "./camarito.css";

const serviceIcons = { cameras: Camera, alarms: ShieldCheck, intercom: DoorOpen, access: KeyRound };
const placeIcons = { home: House, business: Store, community: Building2, parking: ParkingSquare };

/**
 * Controlled guide. Keep mounted and use showLauncher to hide its trigger while
 * another overlay is open. Radix provides focus trapping, Escape and restoration.
 */
export default function Camarito({ open, onOpenChange, showLauncher = true }) {
  const { openDrawer } = useLeadDrawer();
  const { pathname } = useLocation();
  const [step, setStep] = useState("service");
  const [serviceId, setServiceId] = useState("");
  const [placeId, setPlaceId] = useState("");
  const questionRef = useRef(null);
  const bodyRef = useRef(null);
  const pendingService = useRef(null);
  const recommendation = getCamaritoRecommendation(serviceId, placeId);
  const selectedService = camaritoServices.find((item) => item.id === serviceId);
  const whatsappHref = `https://wa.me/34638109947?text=${encodeURIComponent(getWhatsappMessage(selectedService?.path || pathname))}`;

  useEffect(() => {
    if (!open) return;
    questionRef.current?.focus({ preventScroll: true });
    bodyRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [open, step]);

  function startAgain() {
    setServiceId("");
    setPlaceId("");
    setStep("service");
  }

  function requestQuote(service = "") {
    pendingService.current = service;
    onOpenChange(false);
  }

  function handleCloseAutoFocus(event) {
    // Let this modal finish closing before the existing quote drawer takes focus.
    // An empty string is intentional for a request without a selected service.
    if (pendingService.current === null) return;
    event.preventDefault();
    const service = pendingService.current;
    pendingService.current = null;
    openDrawer(service);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {showLauncher && (
        <Dialog.Trigger asChild>
          <button type="button" className="camarito-launcher" aria-label="Abrir Camarito, guía de seguridad">
            <Camera size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>Camarito</span>
          </button>
        </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Overlay className="camarito-overlay" />
        <Dialog.Content
          className="camarito-dialog"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            questionRef.current?.focus({ preventScroll: true });
          }}
          onCloseAutoFocus={handleCloseAutoFocus}
        >
          <header className="camarito-header">
            <span className="camarito-camera" aria-hidden="true"><Camera size={27} strokeWidth={1.8} /></span>
            <div className="camarito-identity">
              <Dialog.Title className="camarito-title">Camarito</Dialog.Title>
              <Dialog.Description className="camarito-description">Tu guía de seguridad</Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button type="button" className="camarito-close" aria-label="Cerrar Camarito"><X size={21} aria-hidden="true" /></button>
            </Dialog.Close>
          </header>

          <div className="camarito-body" ref={bodyRef}>
            <div className="camarito-progress" aria-label={`Paso ${step === "service" ? 1 : step === "place" ? 2 : 3} de 3`}>
              {["Sistema", "Espacio", "Orientación"].map((label, index) => {
                const current = step === "service" ? 0 : step === "place" ? 1 : 2;
                return <span key={label} data-current={index === current} data-complete={index < current}><span aria-hidden="true">{index < current ? <Check size={12} /> : index + 1}</span>{label}</span>;
              })}
            </div>

            {step === "service" && (
              <>
                <h2 className="camarito-question" ref={questionRef} tabIndex={-1}>¿Qué sistema necesitas?</h2>
                <p className="camarito-intro">Elige una opción y te ayudo a dar el siguiente paso.</p>
                <div className="camarito-options">
                  {camaritoServices.map((service) => {
                    const Icon = serviceIcons[service.id];
                    return <button type="button" className="camarito-option" key={service.id} onClick={() => { setServiceId(service.id); setStep("place"); }}>
                      <Icon size={22} aria-hidden="true" />
                      <span><strong>{service.label}</strong><small>{service.detail}</small></span>
                      <ChevronRight className="camarito-chevron" size={17} aria-hidden="true" />
                    </button>;
                  })}
                </div>
                <button type="button" className="camarito-text-action" onClick={() => requestQuote()}>No lo tengo claro. Quiero asesoramiento <ArrowRight size={16} aria-hidden="true" /></button>
              </>
            )}

            {step === "place" && (
              <>
                <button type="button" className="camarito-back" onClick={() => setStep("service")}><ArrowLeft size={16} aria-hidden="true" /> Cambiar sistema</button>
                <p className="camarito-choice-label">{selectedService?.label}</p>
                <h2 className="camarito-question" ref={questionRef} tabIndex={-1}>¿Dónde lo quieres instalar?</h2>
                <p className="camarito-intro">Así podemos orientar mejor tu consulta.</p>
                <div className="camarito-options">
                  {camaritoPlaces.map((place) => {
                    const Icon = placeIcons[place.id];
                    return <button type="button" className="camarito-option" key={place.id} onClick={() => { setPlaceId(place.id); setStep("result"); }}>
                      <Icon size={22} aria-hidden="true" />
                      <span><strong>{place.label}</strong><small>{place.detail}</small></span>
                      <ChevronRight className="camarito-chevron" size={17} aria-hidden="true" />
                    </button>;
                  })}
                </div>
              </>
            )}

            {step === "result" && recommendation && (
              <>
                <button type="button" className="camarito-back" onClick={() => setStep("place")}><ArrowLeft size={16} aria-hidden="true" /> Cambiar espacio</button>
                <h2 className="camarito-question" ref={questionRef} tabIndex={-1}>{recommendation.title}</h2>
                <p className="camarito-intro">Para preparar tu propuesta, el equipo revisará contigo:</p>
                <ul className="camarito-result-points">
                  {recommendation.points.map((point) => <li key={point}><Check size={17} aria-hidden="true" /><span>{point}</span></li>)}
                </ul>
                <p className="camarito-result-note">La solución y el presupuesto se concretan según tu instalación.</p>
                <button type="button" className="camarito-primary" onClick={() => requestQuote(recommendation.formService)}>Pedir presupuesto <ArrowRight size={17} aria-hidden="true" /></button>
                <Link className="camarito-service-link" to={recommendation.service.path} onClick={() => onOpenChange(false)}>Ver {recommendation.service.label.toLowerCase()} <ArrowRight size={16} aria-hidden="true" /></Link>
                <button type="button" className="camarito-text-action" onClick={startAgain}><RotateCcw size={15} aria-hidden="true" /> Empezar de nuevo</button>
              </>
            )}
          </div>
          <footer className="camarito-footer">
            <nav className="camarito-contact" aria-label="Hablar con el equipo">
              <a href="tel:+34638109947"><Phone size={16} aria-hidden="true" /> Llamar al equipo</a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
            </nav>
            <p>Premium Tech Security · Barcelona y área metropolitana</p>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
