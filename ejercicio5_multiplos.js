/**
 * Ejercicio 5: Mostrar los múltiplos de 10 hasta el valor 1500.
 * Debe aparecer en pantalla 10 - 20 - 30 etc.
 */

/**
 * Genera múltiplos de un número hasta un límite específico
 * @param {number} base - Número base para calcular múltiplos
 * @param {number} limite - Valor límite hasta donde generar múltiplos
 * @returns {number[]} - Array con los múltiplos
 */
function generarMultiplos(base, limite) {
    if (base <= 0) {
        console.error('La base debe ser un número positivo');
        return [];
    }
    
    if (limite <= 0) {
        console.error('El límite debe ser un número positivo');
        return [];
    }
    
    const multiplos = [];
    let multiplo = base;
    
    while (multiplo <= limite) {
        multiplos.push(multiplo);
        multiplo += base;
    }
    
    return multiplos;
}

/**
 * Imprime múltiplos en formato de lista horizontal
 * @param {number[]} multiplos - Array de múltiplos
 * @param {string} separador - Separador entre números
 */
function imprimirMultiplosEnLinea(multiplos, separador = ' - ') {
    if (multiplos.length === 0) {
        console.log('No hay múltiplos para mostrar');
        return;
    }
    
    console.log(multiplos.join(separador));
}

/**
 * Imprime múltiplos en formato de columnas
 * @param {number[]} multiplos - Array de múltiplos
 * @param {number} columnas - Cantidad de columnas por fila
 */
function imprimirMultiplosEnColumnas(multiplos, columnas = 10) {
    if (multiplos.length === 0) {
        console.log('No hay múltiplos para mostrar');
        return;
    }
    
    console.log('Múltiplos organizados en columnas:');
    for (let i = 0; i < multiplos.length; i += columnas) {
        const fila = multiplos.slice(i, i + columnas);
        console.log(fila.map(num => num.toString().padStart(6)).join(' '));
    }
}

/**
 * Calcula estadísticas de los múltiplos
 * @param {number[]} multiplos - Array de múltiplos
 * @returns {Object} - Objeto con estadísticas
 */
function calcularEstadisticasMultiplos(multiplos) {
    if (multiplos.length === 0) {
        return { cantidad: 0, suma: 0, promedio: 0, maximo: 0, minimo: 0 };
    }
    
    const cantidad = multiplos.length;
    const suma = multiplos.reduce((total, num) => total + num, 0);
    const promedio = suma / cantidad;
    const maximo = Math.max(...multiplos);
    const minimo = Math.min(...multiplos);
    
    return { cantidad, suma, promedio, maximo, minimo };
}

/**
 * Función principal para mostrar múltiplos de 10 hasta 1500
 */
function mostrarMultiplosDe10Hasta1500() {
    const BASE = 10;
    const LIMITE = 1500;
    
    console.log('=== MÚLTIPLOS DE 10 HASTA 1500 ===');
    console.log(`Generando múltiplos de ${BASE} hasta ${LIMITE}:`);
    console.log();
    
    // Generar múltiplos
    const multiplos = generarMultiplos(BASE, LIMITE);
    
    // Mostrar en formato de línea (como se pide en el ejercicio)
    console.log('Múltiplos en línea:');
    imprimirMultiplosEnLinea(multiplos);
    
    console.log('\n' + '='.repeat(50));
    
    // Mostrar estadísticas
    const estadisticas = calcularEstadisticasMultiplos(multiplos);
    console.log('\n=== ESTADÍSTICAS ===');
    console.log(`Cantidad total de múltiplos: ${estadisticas.cantidad}`);
    console.log(`Suma de todos los múltiplos: ${estadisticas.suma}`);
    console.log(`Promedio: ${estadisticas.promedio}`);
    console.log(`Primer múltiplo: ${estadisticas.minimo}`);
    console.log(`Último múltiplo: ${estadisticas.maximo}`);
    
    // Mostrar algunos múltiplos específicos
    console.log('\n=== MÚLTIPLOS ESPECÍFICOS ===');
    console.log(`Múltiplo #1: ${multiplos[0]}`);
    console.log(`Múltiplo #25: ${multiplos[24] || 'N/A'}`);
    console.log(`Múltiplo #50: ${multiplos[49] || 'N/A'}`);
    console.log(`Múltiplo #100: ${multiplos[99] || 'N/A'}`);
    console.log(`Último múltiplo: ${multiplos[multiplos.length - 1]}`);
    
    // Mostrar en formato de columnas para mejor visualización
    console.log('\n=== VISTA EN COLUMNAS ===');
    imprimirMultiplosEnColumnas(multiplos);
    
    return multiplos;
}

/**
 * Verifica si un número es múltiplo de otro
 * @param {number} numero - Número a verificar
 * @param {number} base - Base para verificar múltiplo
 * @returns {boolean} - True si es múltiplo
 */
function esMultiplo(numero, base) {
    return numero % base === 0;
}

/**
 * Encuentra múltiplos en un rango específico
 * @param {number} base - Número base
 * @param {number} inicio - Inicio del rango
 * @param {number} fin - Fin del rango
 * @returns {number[]} - Múltiplos en el rango
 */
function encontrarMultiplosEnRango(base, inicio, fin) {
    const multiplos = [];
    
    // Encontrar el primer múltiplo >= inicio
    let primerMultiplo = Math.ceil(inicio / base) * base;
    
    // Generar múltiplos hasta el fin
    let multiplo = primerMultiplo;
    while (multiplo <= fin) {
        multiplos.push(multiplo);
        multiplo += base;
    }
    
    return multiplos;
}

// Ejecutar el programa principal
console.log('Ejercicio 5: Múltiplos de 10 hasta 1500');
mostrarMultiplosDe10Hasta1500();

// Ejemplos adicionales
console.log('\n--- Ejemplos con otros múltiplos ---');
console.log('Múltiplos de 7 hasta 100:');
const multiplosDe7 = generarMultiplos(7, 100);
imprimirMultiplosEnLinea(multiplosDe7);

console.log('\nMúltiplos de 15 en el rango 100-200:');
const multiplosDe15EnRango = encontrarMultiplosEnRango(15, 100, 200);
imprimirMultiplosEnLinea(multiplosDe15EnRango);

// Exportar funciones para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generarMultiplos,
        imprimirMultiplosEnLinea,
        imprimirMultiplosEnColumnas,
        calcularEstadisticasMultiplos,
        mostrarMultiplosDe10Hasta1500,
        esMultiplo,
        encontrarMultiplosEnRango
    };
}
