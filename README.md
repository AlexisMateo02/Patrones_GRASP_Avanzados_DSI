# Patrones GRASP Avanzados - Ejemplos en TypeScript - DSI - ISI 301 - 2026

Colección de ejemplos cortos y ejecutables de patrones GRASP avanzados: Interfaces, Polimorfismo, Fabricación Pura, Indirección y Variaciones Protegidas. Cada archivo es independiente, compila y corre por separado, y muestra un caso concreto del patrón correspondiente.

## Integrantes del grupo

- Mistraletti, Alejo
- Mateo, Alexis
- Lescano, Augusto
- Melano, Iara

## Archivos

| Archivo | Patrón | Qué muestra |
|---|---|---|
| `01_Interfaces_MetodoDePago.ts` | Interfaz | `MetodoDePago`, con implementaciones intercambiables (efectivo / tarjeta) |
| `02_Polimorfismo_Descuentos.ts` | Polimorfismo | `ReglaDePrecio`, cálculo de descuento según tipo de cliente |
| `03_FabricacionPura_Persistencia.ts` | Fabricación Pura | `Sale` + `PersistentStorage`, separación entre datos y persistencia |
| `04_Indireccion_TaxAdapter.ts` | Indirección | `TaxMasterAdapter`, adaptador para una API externa |
| `05_VariacionesProtegidas_TaxCalculator.ts` | Variaciones Protegidas | `ITaxCalculator`, mismo problema que 04 con un segundo proveedor agregado sin tocar el núcleo |

Los ejemplos 04 y 05 están relacionados: el 05 reutiliza el `TaxMasterAdapter` del 04 y agrega un proveedor nuevo (`SuperTaxAdapter`) detrás de una interfaz común, mostrando cómo la Indirección, en conjunto con una interfaz estable, deriva en Variaciones Protegidas.

## Requisitos

Antes de empezar, asegurate de tener instalado:

- **Node.js** (v18 o superior). Verificar con:
```bash
  node -v
```
- **pnpm** (gestor de paquetes). Verificar con:
```bash
  pnpm -v
```
- **Git** (Sistema de Gestión del Código Fuente). Verificar con:
```bash
  git --version
```

## 1. Instalación

### Clonar el repositorio

```bash
git clone https://github.com/AlexisMateo02/Patrones_GRASP_Avanzados_DSI.git
cd Patrones_GRASP_Avanzados_DSI
```

### Instalar dependencias

```bash
pnpm install
```

Esto instala `typescript`, `ts-node` y `tsc-watch` como dependencias locales del proyecto.

## Ejecución

Cada archivo es un módulo independiente (usa `export {}` para que las clases con el mismo nombre en distintos archivos, como `TaxMasterAdapter` en 04 y 05, no choquen si se abren o compilan juntos).

**Con `ts-node`, sin generar archivos `.js`:**
```bash
pnpm exec ts-node 01_Interfaces_MetodoDePago.ts
```

**Compilando primero:**
```bash
pnpm exec tsc 01_Interfaces_MetodoDePago.ts
node 01_Interfaces_MetodoDePago.js
```

**En modo watch (recompila y corre automáticamente al guardar):**
```bash
pnpm dev:01   # 01_Interfaces_MetodoDePago.ts
pnpm dev:02   # 02_Polimorfismo_Descuentos.ts
pnpm dev:03   # 03_FabricacionPura_Persistencia.ts
pnpm dev:04   # 04_Indireccion_TaxAdapter.ts
pnpm dev:05   # 05_VariacionesProtegidas_TaxCalculator.ts
```

## Consideraciones sobre cada ejemplo

Los archivos tienen comentarios numerados que indican qué probar en cada uno (descomentar una línea para cambiar de implementación, o para ver un error de compilación intencional). Algunos incluyen al final un bloque comentado con una versión sin el patrón, para contrastar.

- **01 (Interfaces):** al final hay una línea comentada que intenta instanciar la interfaz directamente, la cual sirve para ver el error de compilación correspondiente.
- **02 (Polimorfismo):** incluye una clase adicional (`PrecioJubilado`) comentada, para agregar un nuevo tipo de cliente sin modificar `Venta`.
- **03 (Fabricación Pura):** corre completo en memoria, no escribe nada en disco.
- **04 (Indirección):** incluye una simulación de la API externa (`TaxMasterExternalAPI`) para que corra sin conexión a internet.
- **05 (Variaciones Protegidas):** cambiar `new TaxMasterAdapter()` por `new SuperTaxAdapter()` en la última línea no requiere tocar la clase `Checkout`.
