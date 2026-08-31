// Ejemplo de Variaciones Protegidas: "Protección mediante Interfaces"
export { };

// Contrato común: cada adaptador de impuestos sabe obtener el impuesto,
// sin importar el proveedor.
interface ITaxCalculator {
  obtenerImpuesto(monto: number): number;
}

// --- Proveedor actual: TaxMaster (mismo adaptador del ejemplo de Indirección) ---
class TaxMasterExternalAPI {
  calculateTax(request: { amount: number; currency: string }): { taxValue: number } {
    return { taxValue: request.amount * 0.21 };
  }
}

class TaxMasterAdapter implements ITaxCalculator {
  private api = new TaxMasterExternalAPI();

  obtenerImpuesto(monto: number): number {
    const request = { amount: monto, currency: "ARS" };
    const response = this.api.calculateTax(request);
    return response.taxValue;
  }
}

// --- Proveedor nuevo: implementa el mismo contrato, pero con un formato
// de request/response totalmente distinto por dentro ---
class SuperTaxExternalAPI {
  computeTax(payload: { total: number }): number {
    return payload.total * 0.18;
  }
}

class SuperTaxAdapter implements ITaxCalculator {
  private api = new SuperTaxExternalAPI();

  obtenerImpuesto(monto: number): number {
    return this.api.computeTax({ total: monto });
  }
}

// Checkout sólo conoce ITaxCalculator, nunca los adapters concretos.
class Checkout {
  constructor(private calculator: ITaxCalculator) { }

  procesarVenta(monto: number): void {
    const impuesto = this.calculator.obtenerImpuesto(monto);
    console.log(`Total con impuesto: $${monto + impuesto}`);
  }
}

console.log("\nVariaciones Protegidas: ITaxCalculator");

// 1. Corremos con TaxMasterAdapter
const checkout = new Checkout(new TaxMasterAdapter());
checkout.procesarVenta(1000);

// 2. Cambiamos por SuperTaxAdapter y mostramos que Checkout no cambió nada
// const checkout = new Checkout(new SuperTaxAdapter());
// checkout.procesarVenta(1000);