import { ALARM_KITS } from "../data/alarmKits.js";
import { CAMERA_KITS } from "../data/cameraKits.js";

/**
 * Una referencia de catálogo no es un presupuesto combinado.
 * Los proyectos mixtos, accesos y más de ocho cámaras necesitan estudio.
 * No sumar tarifas ni extrapolar la cobertura de un kit.
 */
export function getSecurityEstimate(services, cameraCount) {
  const selected = [...new Set(services)];
  if (selected.length !== 1) return null;

  if (selected[0] === "alarma") {
    return ALARM_KITS.find((kit) => kit.id === "hogar");
  }

  if (selected[0] !== "camaras" || !Number.isInteger(cameraCount) || cameraCount < 1 || cameraCount > 8) {
    return null;
  }

  const kitId = cameraCount <= 2 ? "basico" : cameraCount <= 4 ? "profesional" : "empresarial";
  return CAMERA_KITS.find((kit) => kit.id === kitId);
}
