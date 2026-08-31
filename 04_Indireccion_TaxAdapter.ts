// Ejemplo de Indirección: "Adaptadores de APIs Externas"
export { };

// Simulación de la API externa (no la controlaríamos ni la escribiríamos nosotros)
class TaxMasterExternalAPI {
  calculateTax(request: { amount: number; currency: string }): { taxValue: number } {
    // formato de respuesta propio de TaxMaster
    return { taxValue: request.amount * 0.21 };
  }
}

// Adapter: Intermediario entre nuestro sistema y el formato de TaxMaster
class TaxMasterAdapter {
  private api = new TaxMasterExternalAPI();

  obtenerImpuesto(monto: number): number {
    const request = { amount: monto, currency: "ARS" };
    const response = this.api.calculateTax(request);
    return response.taxValue;
  }
}

console.log("\nIndirección: TaxMasterAdapter");

const adapter = new TaxMasterAdapter();

// 1. Calculamos el impuesto usando el adapter.
//    El sistema central sólo llama a obtenerImpuesto(), por lo que
//    nunca conoce el formato interno de request/response de TaxMaster.
const impuesto = adapter.obtenerImpuesto(1000);
console.log(`Impuesto calculado: $${impuesto}`);

// 2. Si TaxMaster cambia su forma de calcular (por ejemplo, el 0.21),
//    sólo se toca este archivo, nada del código que consume el adapter.
