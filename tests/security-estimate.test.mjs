import test from "node:test";
import assert from "node:assert/strict";
import { getSecurityEstimate } from "../src/lib/securityEstimate.js";

test("una petición de cámaras y alarma nunca recibe solo el precio de las cámaras", () => {
  for (const services of [["camaras", "alarma"], ["alarma", "accesos"], ["camaras", "accesos"], ["camaras", "alarma", "accesos"]]) {
    assert.equal(getSecurityEstimate(services, 4), null, `${services.join(" + ")} necesita valoración`);
  }
});

test("los accesos y las instalaciones mayores no reutilizan una tarifa sin cobertura", () => {
  assert.equal(getSecurityEstimate(["accesos"], 4), null);
  for (const count of [0, -1, 2.5, 9, 12, 16, NaN]) {
    assert.equal(getSecurityEstimate(["camaras"], count), null, `No asignar un kit a ${count} cámaras`);
  }
});

test("las referencias individuales conservan tarifa, cantidad y condición desde del catálogo", () => {
  const cases = [
    [["alarma"], 0, "hogar", "419", false, undefined],
    [["camaras"], 2, "basico", "723", true, "2 cámaras"],
    [["camaras"], 3, "profesional", "944", false, "4 cámaras"],
    [["camaras"], 8, "empresarial", "1.574", true, "8 cámaras"],
  ];
  for (const [services, count, id, price, isFrom, cameras] of cases) {
    const result = getSecurityEstimate(services, count);
    assert.deepEqual({ id: result.id, price: result.price, isFrom: result.isFrom, cameras: result.cameras }, { id, price, isFrom, cameras });
  }
});
