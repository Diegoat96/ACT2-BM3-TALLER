# Cálculo de IVA, Subtotal y Total con TypeScript

Aplicación de ejemplo que simula la lógica de cálculo de una venta:
**subtotal → IVA → total**, organizada en módulos separados por
responsabilidad.

## Estructura del proyecto

```
ACT2-BM3-TALLER/
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── calculos.ts   # Funciones de cálculo: subtotal, IVA y total
    └── index.ts      # Caso de uso: simula una compra y muestra los resultados
```

### ¿Por qué esta organización?

- **`calculos.ts`** — módulo de lógica de negocio. Contiene únicamente las
  funciones de cálculo (`calcularSubtotal`, `calcularIVA`, `calcularTotal`)
  y la constante `tasaIva`. No imprime nada en consola ni depende de datos
  de ejemplo: solo expone funciones reutilizables.
- **`index.ts`** — módulo de aplicación. Importa las funciones desde
  `calculos.ts`, define datos de ejemplo (precios de productos) y orquesta
  el flujo completo: calcula el subtotal, luego el IVA, luego el total, y
  muestra los resultados por consola.

Separar la lógica de cálculo de la lógica de uso permite reutilizar
`calculos.ts` en otros contextos (una API, una interfaz web, otras
pruebas) sin arrastrar código que no le corresponde.


### Salida esperada

```
Productos: [ 120.5, 75, 30.25, 9.99 ]
Subtotal: Q235.74
IVA (12%): Q28.29
Total: Q264.03
```

## Datos de prueba

Se usó una lista de precios que simula una compra real:

| Dato | Valor |
|---|---|
| Precios de productos | `[120.50, 75, 30.25, 9.99]` |
| Subtotal calculado | Q235.74 |
| IVA calculado (12%) | Q28.29 |
| Total final | **Q264.03** |

Verificación manual: `235.74 × 0.12 = 28.29` y `235.74 + 28.29 = 264.03`,
lo que confirma que la lógica implementada es correcta.