// Ejemplo de Implementación de Interfaces.
export { };

// Contrato común: cada método de pago sabe procesar su propio pago.
interface MetodoDePago {
  procesarPago(monto: number): void;
}

class PagoEfectivo implements MetodoDePago {
  procesarPago(monto: number): void {
    console.log(`Pago en efectivo: $${monto}`);
  }
}

class PagoTarjeta implements MetodoDePago {
  procesarPago(monto: number): void {
    console.log(`Pago con tarjeta: $${monto} (autorizando...)`);
  }
}

// La función pagar() sólo conoce la interfaz, no le importa qué clase le llega acá.
function pagar(metodo: MetodoDePago, monto: number): void {
  metodo.procesarPago(monto);
}

console.log("\nInterfaces: MetodoDePago");

// 1. Ejecutamos con PagoEfectivo
pagar(new PagoEfectivo(), 1500);

// 2. Ejecutamos con PagoTarjeta, con lo que demostramos que no hace falta
//    modificar la función pagar() para usar una nueva forma de pago.
// pagar(new PagoTarjeta(), 1500);

// 3. Para demostrar que las interfaces no se pueden instanciar directamente,
//    descomentamos la siguiente línea para ver el error de compilación
// const x: MetodoDePago = new MetodoDePago();
