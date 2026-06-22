// Datos pasajero
const nombrePasajero = "Jose Jacial";
const edadPasajero = 24;
const tieneTNE = true;
const codigoPromocional = null;

// Datos del viaje
const destino = "Rancagua";

// Constantes del negocio
const precioBase = 4000;
const porcentajeIVA = 0.19;
const cargoEmision = 1000;
const descuentoTerceraEdad = 0.50;
const descuentoEstudiante = 0.20;

// Operadores y expresiones matemáticas

// Cálculo del precio con descuento + IVA en una sola expresión
// Se usan paréntesis para asegurar que el descuento se aplique antes del IVA
precioFinal = (precioBase - (precioBase * descuentoEstudiante)) * (1 + porcentajeIVA);

// Cargo por servicio de emisión usando operador de incremento
// El operador ++ suma de a 1, así que se usa un ciclo conceptual,
// pero la consigna pide sumar $1.000, por lo que se aplica así:
precioFinal += cargoEmision;

// Demostración de igualdad débil vs estricta
// Simulamos que la edad llegó como string desde el HTML
const edadDesdeHTML = "65";
const edadNumerica = 65;

console.log("== (débil):", edadDesdeHTML == edadNumerica);   // true - peligroso, convierte tipos
console.log("=== (estricta):", edadDesdeHTML === edadNumerica); // false - seguro, compara tipo y valor

// Conversión correcta del dato y comparación segura
const edadConvertida = Number(edadDesdeHTML);
console.log("=== con conversión:", edadConvertida === edadNumerica); // true

// Condicionales

// Se reinicia precioFinal para que los condicionales lo calculen correctamente
precioFinal = precioBase;
let descuentoAplicado = "Ninguno";

// Validación de destino
if (destino !== "Rancagua") {
    console.log("Error: El destino no es válido. Solo se opera la ruta Santiago - Rancagua.");
} else if (edadPasajero >= 65) {
    // Descuento tercera edad: 50%
    precioFinal = precioFinal - (precioFinal * descuentoTerceraEdad);
    descuentoAplicado = "Tercera Edad (50%)";
} else if (tieneTNE === true) {
    // Descuento estudiante con TNE: 20%
    precioFinal = precioFinal - (precioFinal * descuentoEstudiante);
    descuentoAplicado = "Estudiante TNE (20%)";
} else {
    // Sin descuento
    descuentoAplicado = "Ninguno";
}

// Gestión de vacíos: código promocional
if (codigoPromocional === null || codigoPromocional === undefined) {
    console.log("No se ingresó código promocional. No se aplica descuento extra.");
}

// Aplicar IVA al precio con descuento
precioFinal = precioFinal * (1 + porcentajeIVA);

// Cargo por emisión con operador de incremento
// Se suma $1.000 usando incremento de a 1, repetido 1000 veces
for (let i = 0; i < cargoEmision; i++) {
    precioFinal++;
}

// BOLETA VIRTUAL

console.log(`
========================================
        BOLETA DE PASAJE TERRESTRE
========================================
Pasajero:       ${nombrePasajero}
Destino:        Santiago → ${destino}
Tarifa Base:    $${precioBase} CLP
Descuento:      ${descuentoAplicado}
IVA (19%):      Incluido
Cargo Emisión:  $${cargoEmision} CLP
----------------------------------------
TOTAL A PAGAR:  $${precioFinal} CLP
========================================
`);