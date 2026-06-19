import { calcularSubtotal, calcularIVA, calcularTotal } from "./calculos";

// Datos de ejemplo: precios de productos en una compra
const productos = [120.5, 75, 30.25, 9.99];

// Cálculos
const subtotal = calcularSubtotal(productos);
const iva = calcularIVA(subtotal);
const total = calcularTotal(subtotal, iva);

// Resultados
console.log("Productos:", productos);
console.log("Subtotal: Q" + subtotal.toFixed(2));
console.log("IVA (12%): Q" + iva.toFixed(2));
console.log("Total: Q" + total.toFixed(2));
