//Valor de la tasa de IVA (12%)
export const tasaIva = 0.12;

//Funcion para calcular el subtotal de una compra
export function calcularSubtotal(precios: number[]): number {
  return precios.reduce((suma, precio) => suma + precio, 0);
}

//Funcion para calcular el IVA a partir del subtotal
export function calcularIVA(subtotal: number, tasa: number = tasaIva): number {
  return subtotal * tasa;
}

//Funcion para calcular el total a pagar sumando el subtotal y el IVA
export function calcularTotal(subtotal: number, iva: number): number {
  return subtotal + iva;
}