/**
 * GUÍA DE EJERCICIOS JAVASCRIPT - ESTRUCTURAS DE CONTROL Y ACUMULADORES
 * 
 * Este archivo ejecuta todos los ejercicios de la guía aplicando buenas prácticas de JavaScript.
 * 
 * Buenas prácticas implementadas:
 * - Funciones puras cuando es posible
 * - Validación de entrada de datos
 * - Nombres descriptivos para variables y funciones
 * - Comentarios explicativos
 * - Manejo de errores
 * - Código modular y reutilizable
 * - Uso apropiado de const/let
 * - Separación de responsabilidades
 */

// Si estamos en Node.js, importar los módulos
let ejercicio1, ejercicio2, ejercicio3, ejercicio4, ejercicio5, ejercicio6, ejercicio7;

try {
    if (typeof require !== 'undefined') {
        ejercicio1 = require('./ejercicio1_notas_alumnos.js');
        ejercicio2 = require('./ejercicio2_altura_promedio.js');
        ejercicio3 = require('./ejercicio3_sueldos_empresa.js');
        ejercicio4 = require('./ejercicio4_serie_aritmetica.js');
        ejercicio5 = require('./ejercicio5_multiplos.js');
        ejercicio6 = require('./ejercicio6_comparar_listas.js');
        ejercicio7 = require('./ejercicio7_pares_impares.js');
    }
} catch (error) {
    console.log('Ejecutando en navegador - las funciones ya están cargadas');
}

/**
 * Función para mostrar un separador visual entre ejercicios
 * @param {string} titulo - Título del ejercicio
 */
function mostrarSeparador(titulo) {
    const linea = '='.repeat(60);
    console.log(`\n${linea}`);
    console.log(`  ${titulo.toUpperCase()}`);
    console.log(`${linea}\n`);
}

/**
 * Función para pausar la ejecución (simulación)
 * @param {number} ms - Milisegundos a esperar
 */
async function esperar(ms = 1000) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Ejecuta todos los ejercicios de la guía
 */
async function ejecutarTodosLosEjercicios() {
    console.log('🚀 INICIANDO EJECUCIÓN DE TODOS LOS EJERCICIOS');
    console.log('📚 Guía de JavaScript - Estructuras de Control y Acumuladores');
    console.log('👨‍💻 Implementado con buenas prácticas de programación');
    
    try {
        // Ejercicio 1: Notas de alumnos
        mostrarSeparador('Ejercicio 1: Análisis de notas de alumnos');
        if (typeof procesarNotasAlumnos !== 'undefined' || ejercicio1) {
            const notasEjemplo = [8.5, 6.2, 9.0, 7.5, 5.8, 8.0, 6.9, 9.2, 7.0, 4.5];
            if (ejercicio1) {
                ejercicio1.procesarNotasAlumnos(notasEjemplo);
            } else {
                procesarNotasAlumnos(notasEjemplo);
            }
        }
        
        await esperar(2000);
        
        // Ejercicio 2: Altura promedio
        mostrarSeparador('Ejercicio 2: Cálculo de altura promedio');
        if (typeof calcularAlturaPromedio !== 'undefined' || ejercicio2) {
            const alturas = [1.75, 1.68, 1.82, 1.65, 1.78];
            if (ejercicio2) {
                ejercicio2.calcularAlturaPromedio(alturas);
            } else {
                calcularAlturaPromedio(alturas);
            }
        }
        
        await esperar(2000);
        
        // Ejercicio 3: Sueldos de empresa
        mostrarSeparador('Ejercicio 3: Análisis de sueldos de empresa');
        if (typeof procesarSueldosEmpresa !== 'undefined' || ejercicio3) {
            const sueldos = [250, 450, 180, 320, 275];
            if (ejercicio3) {
                ejercicio3.procesarSueldosEmpresa(sueldos);
            } else {
                procesarSueldosEmpresa(sueldos);
            }
        }
        
        await esperar(2000);
        
        // Ejercicio 4: Serie aritmética
        mostrarSeparador('Ejercicio 4: Serie aritmética 5-10-15-20...');
        if (typeof generarSerie5_10_15_20 !== 'undefined' || ejercicio4) {
            if (ejercicio4) {
                ejercicio4.generarSerie5_10_15_20();
            } else {
                generarSerie5_10_15_20();
            }
        }
        
        await esperar(2000);
        
        // Ejercicio 5: Múltiplos de 10
        mostrarSeparador('Ejercicio 5: Múltiplos de 10 hasta 1500');
        if (typeof mostrarMultiplosDe10Hasta1500 !== 'undefined' || ejercicio5) {
            if (ejercicio5) {
                ejercicio5.mostrarMultiplosDe10Hasta1500();
            } else {
                mostrarMultiplosDe10Hasta1500();
            }
        }
        
        await esperar(2000);
        
        // Ejercicio 6: Comparación de listas
        mostrarSeparador('Ejercicio 6: Comparación de dos listas');
        if (typeof ejecutarComparacionListas !== 'undefined' || ejercicio6) {
            const lista1 = [5, 8, 3];
            const lista2 = [7, 2, 9];
            if (ejercicio6) {
                ejercicio6.ejecutarComparacionListas(lista1, lista2);
            } else {
                ejecutarComparacionListas(lista1, lista2);
            }
        }
        
        await esperar(2000);
        
        // Ejercicio 7: Pares e impares
        mostrarSeparador('Ejercicio 7: Análisis de números pares e impares');
        if (typeof procesarNumerosParesImpares !== 'undefined' || ejercicio7) {
            const numeros = [12, 7, 24, 9, 15];
            if (ejercicio7) {
                ejercicio7.procesarNumerosParesImpares(numeros);
            } else {
                procesarNumerosParesImpares(numeros);
            }
        }
        
        // Resumen final
        mostrarSeparador('Resumen de ejecución completada');
        console.log('✅ Todos los ejercicios han sido ejecutados exitosamente');
        console.log('📋 Resumen de ejercicios:');
        console.log('   1. ✓ Análisis de notas de alumnos (>=7 vs <7)');
        console.log('   2. ✓ Cálculo de altura promedio de 5 personas');
        console.log('   3. ✓ Análisis salarial de empresa (rangos y total)');
        console.log('   4. ✓ Serie aritmética de 20 términos (5-10-15-20...)');
        console.log('   5. ✓ Múltiplos de 10 hasta 1500');
        console.log('   6. ✓ Comparación de listas con valores acumulados');
        console.log('   7. ✓ Clasificación de números en pares e impares');
        console.log('\n🎯 Conceptos aplicados:');
        console.log('   • Estructuras de control (if/else, for, while)');
        console.log('   • Acumuladores y contadores');
        console.log('   • Validación de datos');
        console.log('   • Funciones modulares');
        console.log('   • Manejo de arrays');
        console.log('   • Operador módulo (%)');
        console.log('   • Buenas prácticas de JavaScript');
        
    } catch (error) {
        console.error('❌ Error durante la ejecución:', error.message);
    }
}

/**
 * Menú interactivo para ejecutar ejercicios individuales
 */
function mostrarMenu() {
    console.log('\n📚 MENÚ DE EJERCICIOS JAVASCRIPT');
    console.log('════════════════════════════════');
    console.log('1. Análisis de notas de alumnos');
    console.log('2. Altura promedio de personas');
    console.log('3. Sueldos de empresa');
    console.log('4. Serie aritmética 5-10-15-20...');
    console.log('5. Múltiplos de 10 hasta 1500');
    console.log('6. Comparación de listas');
    console.log('7. Números pares e impares');
    console.log('8. Ejecutar todos los ejercicios');
    console.log('0. Salir');
    console.log('════════════════════════════════');
}

/**
 * Función principal que inicia el programa
 */
function main() {
    console.log('🎓 GUÍA DE EJERCICIOS JAVASCRIPT');
    console.log('Concepto de acumulador y estructuras de control');
    console.log('Implementación con buenas prácticas de programación\n');
    
    // En un navegador, ejecutar todos automáticamente
    if (typeof window !== 'undefined') {
        ejecutarTodosLosEjercicios();
    } else {
        // En Node.js, mostrar menú (en este caso solo ejecutamos todos)
        ejecutarTodosLosEjercicios();
    }
}

// Ejecutar el programa principal
if (typeof window !== 'undefined') {
    // En navegador
    document.addEventListener('DOMContentLoaded', main);
} else {
    // En Node.js
    main();
}

// Exportar funciones principales
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ejecutarTodosLosEjercicios,
        mostrarMenu,
        main
    };
}
