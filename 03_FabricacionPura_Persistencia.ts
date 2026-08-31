// Ejemplo de Fabricación Pura: "Persistencia de Datos"
export { };

class Sale {
  constructor(public id: number, public monto: number, public cliente: string) { }
}

// Fabricación Pura: PersistentStorage es una clase inventada
// que no representa nada del dominio,
// pero agrupa la responsabilidad de persistir objetos.
class PersistentStorage {
  private datos: Sale[] = [];

  guardar(venta: Sale): void {
    this.datos.push(venta);
    console.log(`Venta #${venta.id} guardada (cliente: ${venta.cliente}).`);
  }

  buscarPorId(id: number): Sale | undefined {
    return this.datos.find((v) => v.id === id);
  }

  listarTodas(): Sale[] {
    return this.datos;
  }
}

console.log("\nFabricación Pura: Sale + PersistentStorage");

const storage = new PersistentStorage();

// 1. Guardamos la primera venta
const venta1 = new Sale(1, 5000, "Alexis");
storage.guardar(venta1);

// 2. Guardamos una segunda venta y mostramos que PersistentStorage
//    se reutiliza sin cambiar nada de su código
// const venta2 = new Sale(2, 3200, "Iara");
// storage.guardar(venta2);

console.log("Buscando venta #1:", storage.buscarPorId(1));
console.log("Todas las ventas guardadas:", storage.listarTodas());

/*
 * Así se vería aplicando Information Expert a secas, para contrastar:
 *
 * class Sale {
 *   id: number; monto: number; cliente: string;
 *   guardarEnBaseDeDatos() {
 *     // lógica de conexión, queries, etc. mezclada con los datos de la venta
 *   }
 * }
 */
