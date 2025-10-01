/**
 * Ejercicio 7: Desarrollar un programa que permita cargar 5 números enteros y luego nos informe 
 * cuántos valores fueron pares y cuántos impares.
 * Emplear el operador "%" en la condición de la estructura condicional.
 * if (valor%2==0) 
 * El operador "%" retorna el resto de la división valor / 2. Por ejemplo: 12 % 2, retorna 0; 13 % 
 * 2, retorna 1, porque el resto de dividir 13 en 2 es 1.
 */

/**
 * Verifica si un valor es un número entero válido
 * @param {any} valor - Valor a verificar
 * @returns {boolean} - True si es un número entero válido
 */
function esEnteroValido(valor) {
    return typeof valor === 'number' && Number.isInteger(valor) && isFinite(valor);
}

/**
 * Determina si un número es par usando el operador módulo (%)
 * @param {number} numero - Número a verificar
 * @returns {boolean} - True si el número es par
 */
function esPar(numero) {
    if (numero % 2 === 0) {
        return true;
    }
    return false;
}

/**
 * Determina si un número es impar usando el operador módulo (%)
 * @param {number} numero - Número a verificar
 * @returns {boolean} - True si el número es impar
 */
function esImpar(numero) {
    if (numero % 2 === 0) {
        return false;
    }
    return true;
}

/**
 * Analiza una lista de números y los clasifica en pares e impares
 * @param {number[]} numeros - Array de números enteros
 * @returns {Object} - Objeto con estadísticas de pares e impares
 */
function analizarParesImpares(numeros) {
    let cantidadPares = 0;
    let cantidadImpares = 0;
    const numerosPares = [];
    const numerosImpares = [];
    const numerosInvalidos = [];
    
    for (const numero of numeros) {
        // Validar que sea un entero válido
        if (!esEnteroValido(numero)) {
            numerosInvalidos.push(numero);
            console.warn(`Valor inválido encontrado: ${numero}. Debe ser un número entero.`);
            continue;
        }
        
        // Usar el operador % como se especifica en el ejercicio
        if (numero % 2 === 0) {
            cantidadPares++;
            numerosPares.push(numero);
        } else {
            cantidadImpares++;
            numerosImpares.push(numero);
        }
    }
    
    return {
        cantidadPares,
        cantidadImpares,
        numerosPares,
        numerosImpares,
        numerosInvalidos,
        totalProcesados: cantidadPares + cantidadImpares,
        totalOriginal: numeros.length
    };
}

/**
 * Valida que se hayan ingresado exactamente 5 números
 * @param {Array} numeros - Array de números a validar
 * @returns {Object} - Resultado de la validación
 */
function validarCantidadNumeros(numeros) {
    if (!Array.isArray(numeros)) {
        return {
            esValido: false,
            mensaje: 'Se debe proporcionar un array de números'
        };
    }
    
    if (numeros.length !== 5) {
        return {
            esValido: false,
            mensaje: `Se deben ingresar exactamente 5 números. Recibidos: ${numeros.length}`
        };
    }
    
    return {
        esValido: true,
        mensaje: 'Cantidad correcta de números'
    };
}

/**
 * Muestra el análisis de pares e impares de forma detallada
 * @param {Object} analisis - Resultado del análisis de pares e impares
 * @param {number[]} numerosOriginales - Array original de números
 */
function mostrarAnalisisParesImpares(analisis, numerosOriginales) {
    console.log('=== ANÁLISIS DE NÚMEROS PARES E IMPARES ===');
    console.log(`Números ingresados: [${numerosOriginales.join(', ')}]`);
    console.log();
    
    // Mostrar números inválidos si los hay
    if (analisis.numerosInvalidos.length > 0) {
        console.log(`⚠️  Números inválidos encontrados: [${analisis.numerosInvalidos.join(', ')}]`);
        console.log();
    }
    
    // Mostrar resultados principales
    console.log('📊 RESULTADOS:');
    console.log(`   Números pares: ${analisis.cantidadPares}`);
    console.log(`   Números impares: ${analisis.cantidadImpares}`);
    console.log();
    
    // Mostrar detalles de cada categoría
    if (analisis.numerosPares.length > 0) {
        console.log(`🔢 Números pares encontrados: [${analisis.numerosPares.join(', ')}]`);
        console.log('   Verificación:');
        analisis.numerosPares.forEach(num => {
            console.log(`   ${num} ÷ 2 = ${num / 2} (resto ${num % 2}) → PAR`);
        });
        console.log();
    }
    
    if (analisis.numerosImpares.length > 0) {
        console.log(`🔢 Números impares encontrados: [${analisis.numerosImpares.join(', ')}]`);
        console.log('   Verificación:');
        analisis.numerosImpares.forEach(num => {
            console.log(`   ${num} ÷ 2 = ${Math.floor(num / 2)} (resto ${num % 2}) → IMPAR`);
        });
        console.log();
    }
    
    // Estadísticas adicionales
    console.log('📈 ESTADÍSTICAS:');
    console.log(`   Total procesados: ${analisis.totalProcesados} de ${analisis.totalOriginal}`);
    if (analisis.totalProcesados > 0) {
        const porcentajePares = ((analisis.cantidadPares / analisis.totalProcesados) * 100).toFixed(1);
        const porcentajeImpares = ((analisis.cantidadImpares / analisis.totalProcesados) * 100).toFixed(1);
        console.log(`   Porcentaje pares: ${porcentajePares}%`);
        console.log(`   Porcentaje impares: ${porcentajeImpares}%`);
    }
}

/**
 * Genera números enteros aleatorios para testing
 * @param {number} cantidad - Cantidad de números a generar
 * @param {number} min - Valor mínimo
 * @param {number} max - Valor máximo
 * @returns {number[]} - Array de números aleatorios
 */
function generarNumerosAleatorios(cantidad = 5, min = -50, max = 50) {
    const numeros = [];
    for (let i = 0; i < cantidad; i++) {
        const numero = Math.floor(Math.random() * (max - min + 1)) + min;
        numeros.push(numero);
    }
    return numeros;
}

/**
 * Función principal del programa
 * @param {number[]} numerosEnteros - Array con los 5 números enteros
 */
function procesarNumerosParesImpares(numerosEnteros = null) {
    console.log('Ejercicio 7: Análisis de números pares e impares');
    console.log('Usando el operador % (módulo) para determinar paridad');
    console.log();
    
    // Si no se proporcionan números, usar ejemplo predefinido
    if (!numerosEnteros) {
        numerosEnteros = [12, 7, 24, 9, 15];
        console.log('📝 Usando números de ejemplo:');
    }
    
    // Validar cantidad de números
    const validacion = validarCantidadNumeros(numerosEnteros);
    if (!validacion.esValido) {
        console.error(`❌ Error: ${validacion.mensaje}`);
        return null;
    }
    
    // Realizar análisis
    const analisis = analizarParesImpares(numerosEnteros);
    
    // Mostrar resultados
    mostrarAnalisisParesImpares(analisis, numerosEnteros);
    
    return analisis;
}

/**
 * Demostración del operador módulo (%) con diferentes ejemplos
 */
function demostrarOperadorModulo() {
    console.log('=== DEMOSTRACIÓN DEL OPERADOR % (MÓDULO) ===');
    console.log('El operador % retorna el resto de una división:');
    console.log();
    
    const ejemplos = [12, 13, 0, -8, -7, 100, 101];
    
    ejemplos.forEach(num => {
        const resto = num % 2;
        const tipo = resto === 0 ? 'PAR' : 'IMPAR';
        console.log(`${num} % 2 = ${resto} → ${tipo}`);
    });
    
    console.log();
    console.log('Regla: Si número % 2 == 0, entonces es PAR, sino es IMPAR');
}

// Ejecutar ejemplos del programa
console.log('Ejercicio 7: Clasificación de números en pares e impares');
console.log();

// Demostrar el operador módulo
demostrarOperadorModulo();

console.log('\n' + '─'.repeat(50) + '\n');

// Ejemplo 1: Números predefinidos
procesarNumerosParesImpares([12, 7, 24, 9, 15]);

console.log('\n' + '─'.repeat(50) + '\n');

// Ejemplo 2: Números aleatorios
console.log('--- Ejemplo con números aleatorios ---');
const numerosAleatorios = generarNumerosAleatorios();
procesarNumerosParesImpares(numerosAleatorios);

console.log('\n' + '─'.repeat(50) + '\n');

// Ejemplo 3: Casos especiales
console.log('--- Ejemplo con casos especiales ---');
procesarNumerosParesImpares([0, -4, -3, 1000, -1001]);

console.log('\n' + '─'.repeat(50) + '\n');

// Ejemplo 4: Validación de errores
console.log('--- Ejemplo de validación ---');
console.log('Probando con cantidad incorrecta de números:');
const resultadoError = procesarNumerosParesImpares([1, 2, 3]); // Solo 3 números en lugar de 5

console.log('\nProbando con números no enteros:');
const analisisConDecimals = analizarParesImpares([2, 3.5, 4, 'texto', 6]);
mostrarAnalisisParesImpares(analisisConDecimals, [2, 3.5, 4, 'texto', 6]);

// Exportar funciones para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        esEnteroValido,
        esPar,
        esImpar,
        analizarParesImpares,
        validarCantidadNumeros,
        mostrarAnalisisParesImpares,
        generarNumerosAleatorios,
        procesarNumerosParesImpares,
        demostrarOperadorModulo
    };
}
