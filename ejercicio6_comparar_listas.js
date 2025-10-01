/**
 * Ejercicio 6: Realizar un programa que permita cargar dos listas de 3 valores cada una.
 * Informar con un mensaje cuál de las dos listas tiene un valor acumulado mayor
 * (mensajes 'Lista 1 mayor', 'Lista 2 mayor', 'Listas iguales').
 * Tener en cuenta que puede haber dos o más estructuras repetitivas en un algoritmo.
 */

/**
 * Valida si un valor es un número válido
 * @param {any} valor - Valor a validar
 * @returns {boolean} - True si es un número válido
 */
function esNumeroValido(valor) {
    return typeof valor === 'number' && !isNaN(valor) && isFinite(valor);
}

/**
 * Valida si una lista tiene exactamente 3 elementos numéricos
 * @param {Array} lista - Lista a validar
 * @returns {Object} - Resultado de la validación
 */
function validarLista(lista) {
    if (!Array.isArray(lista)) {
        return { esValida: false, mensaje: 'El parámetro debe ser un array' };
    }
    
    if (lista.length !== 3) {
        return { 
            esValida: false, 
            mensaje: `La lista debe tener exactamente 3 elementos. Recibida: ${lista.length} elementos` 
        };
    }
    
    for (let i = 0; i < lista.length; i++) {
        if (!esNumeroValido(lista[i])) {
            return { 
                esValida: false, 
                mensaje: `El elemento en la posición ${i + 1} no es un número válido: ${lista[i]}` 
            };
        }
    }
    
    return { esValida: true, mensaje: 'Lista válida' };
}

/**
 * Calcula la suma (acumulado) de los valores de una lista
 * @param {number[]} lista - Lista de números
 * @returns {number} - Suma total de los elementos
 */
function calcularAcumulado(lista) {
    return lista.reduce((suma, valor) => suma + valor, 0);
}

/**
 * Compara dos listas y determina cuál tiene mayor valor acumulado
 * @param {number[]} lista1 - Primera lista de 3 valores
 * @param {number[]} lista2 - Segunda lista de 3 valores
 * @returns {Object} - Resultado de la comparación
 */
function compararListas(lista1, lista2) {
    // Validar ambas listas
    const validacion1 = validarLista(lista1);
    const validacion2 = validarLista(lista2);
    
    if (!validacion1.esValida) {
        return { 
            error: true, 
            mensaje: `Error en Lista 1: ${validacion1.mensaje}` 
        };
    }
    
    if (!validacion2.esValida) {
        return { 
            error: true, 
            mensaje: `Error en Lista 2: ${validacion2.mensaje}` 
        };
    }
    
    // Calcular acumulados
    const acumulado1 = calcularAcumulado(lista1);
    const acumulado2 = calcularAcumulado(lista2);
    
    // Determinar resultado
    let mensaje;
    let ganadora;
    
    if (acumulado1 > acumulado2) {
        mensaje = 'Lista 1 mayor';
        ganadora = 1;
    } else if (acumulado2 > acumulado1) {
        mensaje = 'Lista 2 mayor';
        ganadora = 2;
    } else {
        mensaje = 'Listas iguales';
        ganadora = null;
    }
    
    return {
        error: false,
        mensaje,
        ganadora,
        acumulado1,
        acumulado2,
        diferencia: Math.abs(acumulado1 - acumulado2),
        lista1: [...lista1],
        lista2: [...lista2]
    };
}

/**
 * Muestra el resultado de la comparación de forma detallada
 * @param {Object} resultado - Resultado de compararListas()
 */
function mostrarResultado(resultado) {
    if (resultado.error) {
        console.error(`❌ ${resultado.mensaje}`);
        return;
    }
    
    console.log('=== COMPARACIÓN DE LISTAS ===');
    console.log(`Lista 1: [${resultado.lista1.join(', ')}]`);
    console.log(`Lista 2: [${resultado.lista2.join(', ')}]`);
    console.log();
    console.log(`Acumulado Lista 1: ${resultado.acumulado1}`);
    console.log(`Acumulado Lista 2: ${resultado.acumulado2}`);
    console.log(`Diferencia: ${resultado.diferencia}`);
    console.log();
    console.log(`🏆 RESULTADO: ${resultado.mensaje}`);
    
    if (resultado.ganadora) {
        console.log(`   La Lista ${resultado.ganadora} tiene un valor acumulado mayor.`);
    } else {
        console.log(`   Ambas listas tienen el mismo valor acumulado.`);
    }
}

/**
 * Genera listas aleatorias para testing
 * @param {number} min - Valor mínimo para los elementos
 * @param {number} max - Valor máximo para los elementos
 * @returns {Array} - Array con dos listas aleatorias
 */
function generarListasAleatorias(min = 1, max = 100) {
    const lista1 = Array.from({ length: 3 }, () => 
        Math.floor(Math.random() * (max - min + 1)) + min
    );
    const lista2 = Array.from({ length: 3 }, () => 
        Math.floor(Math.random() * (max - min + 1)) + min
    );
    
    return { lista1, lista2 };
}

/**
 * Función principal del programa
 * @param {number[]} lista1 - Primera lista (opcional, se generará si no se proporciona)
 * @param {number[]} lista2 - Segunda lista (opcional, se generará si no se proporciona)
 */
function ejecutarComparacionListas(lista1, lista2) {
    console.log('Ejercicio 6: Comparación de listas de 3 valores');
    console.log();
    
    // Si no se proporcionan listas, usar ejemplos predefinidos
    if (!lista1 || !lista2) {
        lista1 = lista1 || [5, 8, 3];
        lista2 = lista2 || [7, 2, 9];
        console.log('📝 Usando listas de ejemplo:');
    } else {
        console.log('📝 Usando listas proporcionadas:');
    }
    
    const resultado = compararListas(lista1, lista2);
    mostrarResultado(resultado);
    
    return resultado;
}

// Ejecutar ejemplos
console.log('Ejercicio 6: Comparación de dos listas de 3 valores cada una');
console.log();

// Ejemplo 1: Listas predefinidas
ejecutarComparacionListas([5, 8, 3], [7, 2, 9]);

console.log('\n' + '─'.repeat(50) + '\n');

// Ejemplo 2: Lista 1 mayor
console.log('--- Ejemplo 2: Lista 1 mayor ---');
ejecutarComparacionListas([10, 15, 20], [5, 8, 12]);

console.log('\n' + '─'.repeat(50) + '\n');

// Ejemplo 3: Listas iguales
console.log('--- Ejemplo 3: Listas iguales ---');
ejecutarComparacionListas([10, 5, 5], [8, 7, 5]);

console.log('\n' + '─'.repeat(50) + '\n');

// Ejemplo 4: Listas aleatorias
console.log('--- Ejemplo 4: Listas aleatorias ---');
const { lista1: listaRand1, lista2: listaRand2 } = generarListasAleatorias(1, 20);
ejecutarComparacionListas(listaRand1, listaRand2);

console.log('\n' + '─'.repeat(50) + '\n');

// Ejemplo 5: Casos con errores (para demostrar validación)
console.log('--- Ejemplo 5: Casos de validación ---');
console.log('Probando lista con elementos inválidos:');
const resultadoError = compararListas([1, 'texto', 3], [4, 5, 6]);
mostrarResultado(resultadoError);

console.log('\nProbando lista con cantidad incorrecta de elementos:');
const resultadoError2 = compararListas([1, 2], [4, 5, 6]);
mostrarResultado(resultadoError2);

// Exportar funciones para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        esNumeroValido,
        validarLista,
        calcularAcumulado,
        compararListas,
        mostrarResultado,
        generarListasAleatorias,
        ejecutarComparacionListas
    };
}
