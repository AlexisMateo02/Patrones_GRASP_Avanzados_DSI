// Ejemplo de Polimorfismo: "Cálculo de Descuentos en Ventas"
export { };

// Contrato común: cada regla de precio sabe calcular su propio total.
interface ReglaDePrecio {
  calcularTotal(subtotal: number): number;
}

class PrecioRegular implements ReglaDePrecio {
  calcularTotal(subtotal: number): number {
    return subtotal;
  }
}

class PrecioVIP implements ReglaDePrecio {
  calcularTotal(subtotal: number): number {
    return subtotal * 0.85; // 15% de descuento
  }
}

class PrecioMayorista implements ReglaDePrecio {
  calcularTotal(subtotal: number): number {
    return subtotal - 500; // Bonificación fija por volumen
  }
}

/*
class PrecioJubilado implements ReglaDePrecio {
  calcularTotal(subtotal: number): number {
    return subtotal * 0.7; // 30% de descuento
  }
}
*/

class Venta {
  constructor(private subtotal: number, private regla: ReglaDePrecio) { }

  calcularTotal(): number {
    return this.regla.calcularTotal(this.subtotal);
  }
}

console.log("\nPolimorfismo: Cálculo de Descuentos en Ventas");

// 1. Ejecutamos con estos tres clientes
const ventas: Venta[] = [
  new Venta(10000, new PrecioRegular()),
  new Venta(10000, new PrecioVIP()),
  new Venta(10000, new PrecioMayorista()),
];

// 2. Para agregar una nueva venta con un nuevo tipo de cálculo de descuento,
//    descomentamos la clase PrecioJubilado y agregamos la siguiente línea:
// ventas.push(new Venta(10000, new PrecioJubilado()));

ventas.forEach((v, i) => {
  console.log(`Venta ${i + 1} -> Total: $${v.calcularTotal()}`);
});

/*
 * Así se vería sin polimorfismo, para contrastar:
 *
 * function calcularTotalMalDiseño(tipoCliente: string, subtotal: number): number {
 *   if (tipoCliente === "VIP") return subtotal * 0.85;
 *   else if (tipoCliente === "Mayorista") return subtotal - 500;
 *   // cada cliente nuevo obliga a tocar esta función de nuevo
 *   return subtotal;
 * }
 */
