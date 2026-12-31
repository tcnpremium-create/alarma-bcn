import React from 'react'
import ReactDOM from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from '@/App.jsx'
import '@/index.css'
import { initConsentOnLoad } from '@/lib/consent'
import { installClickTracking } from '@/lib/analytics'
import { IS_PRIVATE_REVIEW, installPrivateReviewGuards } from '@/lib/privateReview'

// Carga (o mantiene desactivados) los scripts de analítica/publicidad
// según la decisión de cookies guardada — ver src/lib/consent.js. Debe
// ejecutarse antes de renderizar para que la desactivación por defecto
// (window['ga-disable-...']) esté lista antes de cualquier otro script.
if (!IS_PRIVATE_REVIEW) initConsentOnLoad();
installPrivateReviewGuards();
// click_phone / click_whatsapp (solo se envían con consentimiento de analítica).
if (!IS_PRIVATE_REVIEW) installClickTracking();

ReactDOM.createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
)