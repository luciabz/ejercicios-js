/**
 * Ejercicio 2: Se ingresan un conjunto de 5 alturas de personas por teclado.
 * Mostrar la altura promedio de las personas.
 */

/**
 * Valida si una altura está en un rango razonable
 * @param {number} altura - La altura a validar (en metros o centímetros)
 * @returns {boolean} - True si la altura es válida
 */
function esAlturaValida(altura) {
    // Asumimos alturas en metros entre 0.5m y 2.5m
    return typeof altura === 'number' && altura > 0.5 && altura < 2.5;
}

/**
 * Calcula el promedio de un array de números
 * @param {number[]} numeros - Array de números
 * @returns {number} - El promedio de los números
 */
function calcularPromedio(numeros) {
    if (numeros.length === 0) {
        return 0;
    }
    
    const suma = numeros.reduce((total, num) => total + num, 0);
    return suma / numeros.length;
}

/**
 * Procesa las alturas y calcula el promedio
 * @param {number[]} alturas - Array con las 5 alturas en metros
 */
function calcularAlturaPromedio(alturas = []) {
    if (alturas.length !== 5) {
        console.error('Error: Se deben ingresar exactamente 5 alturas.');
        return;
    }
    
    // Validar todas las alturas
    const alturasValidas = alturas.filter(altura => {
        if (!esAlturaValida(altura)) {
            console.warn(`Altura inválida: ${altura}m. Debe estar entre 0.5m y 2.5m.`);
            return false;
        }
        return true;
    });
    
    if (alturasValidas.length === 0) {
        console.error('No hay alturas válidas para procesar.');
        return;
    }
    
    const promedio = calcularPromedio(alturasValidas);
    
    console.log('=== ANÁLISIS DE ALTURAS ===');
    console.log(`Alturas ingresadas: ${alturas.map(h => `${h}m`).join(', ')}`);
    console.log(`Alturas válidas procesadas: ${alturasValidas.length}`);
    console.log(`Altura promedio: ${promedio.toFixed(2)}m`);
    
    return promedio;
}

/**
 * Función interactiva para ingresar alturas (simulación)
 */
function ingresarAlturas() {
    // Simulación de entrada de datos - en un entorno real se usaría prompt() o readline
    const alturasSimuladas = [1.75, 1.68, 1.82, 1.65, 1.78];
    
    console.log('Ingresando alturas de 5 personas...');
    return alturasSimuladas;
}

// Ejemplo de uso
console.log('Ejercicio 2: Cálculo de altura promedio');
const alturas = ingresarAlturas();
calcularAlturaPromedio(alturas);

// Ejemplo con datos adicionales
console.log('\n--- Ejemplo con datos diferentes ---');
const otrasAlturas = [1.60, 1.85, 1.72, 1.90, 1.67];
calcularAlturaPromedio(otrasAlturas);

// Exportar funciones para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        esAlturaValida,
        calcularPromedio,
        calcularAlturaPromedio,
        ingresarAlturas
    };
}
