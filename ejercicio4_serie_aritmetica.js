/**
 * Ejercicio 4: Realizar un programa que imprima 20 términos de la serie 5 - 10 - 15 - 20, etc.
 * (No se ingresan valores por teclado)
 */

/**
 * Genera una serie aritmética
 * @param {number} primerTermino - El primer término de la serie
 * @param {number} diferencia - La diferencia común entre términos
 * @param {number} cantidad - Cantidad de términos a generar
 * @returns {number[]} - Array con los términos de la serie
 */
function generarSerieAritmetica(primerTermino, diferencia, cantidad) {
    if (cantidad <= 0) {
        console.warn('La cantidad de términos debe ser mayor a 0');
        return [];
    }
    
    const serie = [];
    let terminoActual = primerTermino;
    
    for (let i = 0; i < cantidad; i++) {
        serie.push(terminoActual);
        terminoActual += diferencia;
    }
    
    return serie;
}

/**
 * Imprime los términos de una serie de forma legible
 * @param {number[]} serie - Array con los términos de la serie
 * @param {string} separador - Separador entre términos
 */
function imprimirSerie(serie, separador = ' - ') {
    if (serie.length === 0) {
        console.log('Serie vacía');
        return;
    }
    
    console.log(serie.join(separador));
}

/**
 * Calcula estadísticas de la serie
 * @param {number[]} serie - Array con los términos de la serie
 * @returns {Object} - Objeto con estadísticas de la serie
 */
function calcularEstadisticasSerie(serie) {
    if (serie.length === 0) {
        return { suma: 0, promedio: 0, maximo: 0, minimo: 0 };
    }
    
    const suma = serie.reduce((total, termino) => total + termino, 0);
    const promedio = suma / serie.length;
    const maximo = Math.max(...serie);
    const minimo = Math.min(...serie);
    
    return { suma, promedio, maximo, minimo };
}

/**
 * Función principal para generar e imprimir la serie 5-10-15-20...
 */
function generarSerie5_10_15_20() {
    const PRIMER_TERMINO = 5;
    const DIFERENCIA = 5;
    const CANTIDAD_TERMINOS = 20;
    
    console.log('=== SERIE ARITMÉTICA 5-10-15-20... ===');
    console.log(`Generando ${CANTIDAD_TERMINOS} términos de la serie:`);
    console.log(`Primer término: ${PRIMER_TERMINO}`);
    console.log(`Diferencia común: ${DIFERENCIA}`);
    console.log();
    
    // Generar la serie
    const serie = generarSerieAritmetica(PRIMER_TERMINO, DIFERENCIA, CANTIDAD_TERMINOS);
    
    // Imprimir la serie
    console.log('Serie completa:');
    imprimirSerie(serie);
    
    // Mostrar estadísticas
    const estadisticas = calcularEstadisticasSerie(serie);
    console.log('\n=== ESTADÍSTICAS DE LA SERIE ===');
    console.log(`Cantidad de términos: ${serie.length}`);
    console.log(`Suma total: ${estadisticas.suma}`);
    console.log(`Promedio: ${estadisticas.promedio}`);
    console.log(`Valor máximo: ${estadisticas.maximo}`);
    console.log(`Valor mínimo: ${estadisticas.minimo}`);
    
    // Mostrar algunos términos específicos
    console.log('\n=== TÉRMINOS ESPECÍFICOS ===');
    console.log(`Término 1: ${serie[0]}`);
    console.log(`Término 10: ${serie[9]}`);
    console.log(`Término 20: ${serie[19]}`);
    
    return serie;
}

/**
 * Versión alternativa que muestra la serie en formato de tabla
 * @param {number[]} serie - Array con los términos
 */
function mostrarSerieEnTabla(serie) {
    console.log('\n=== SERIE EN FORMATO TABLA ===');
    console.log('Posición | Término');
    console.log('---------|--------');
    
    serie.forEach((termino, indice) => {
        const posicion = (indice + 1).toString().padStart(8);
        const valor = termino.toString().padStart(7);
        console.log(`${posicion} | ${valor}`);
    });
}

// Ejecutar el programa principal
console.log('Ejercicio 4: Serie aritmética 5-10-15-20...');
const serieGenerada = generarSerie5_10_15_20();

// Mostrar versión en tabla
mostrarSerieEnTabla(serieGenerada);

// Ejemplo de uso con diferentes parámetros
console.log('\n--- Ejemplo con serie diferente ---');
console.log('Serie de múltiplos de 3 (primeros 10 términos):');
const serieMultiplos3 = generarSerieAritmetica(3, 3, 10);
imprimirSerie(serieMultiplos3);

// Exportar funciones para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generarSerieAritmetica,
        imprimirSerie,
        calcularEstadisticasSerie,
        generarSerie5_10_15_20,
        mostrarSerieEnTabla
    };
}
