import React from "react";

/** One compact help control. Direct contact options live in the menu and guide. */
export default function MobileFloatingCTA({ children, hidden = false }) {
  return (
    <aside className="helpControl27" aria-label="Guía de seguridad" hidden={hidden}>
      {children}
    </aside>
  );
}
