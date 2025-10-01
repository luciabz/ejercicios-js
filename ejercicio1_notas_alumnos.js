/**
 * Ejercicio 1: Programa que lee 10 notas de alumnos e informa cuántos tienen notas
 * mayores o iguales a 7 y cuántos menores.
 */

/**
 * Valida si una nota está en el rango válido (0-10)
 * @param {number} nota - La nota a validar
 * @returns {boolean} - True si la nota es válida
 */
function esNotaValida(nota) {
    return typeof nota === 'number' && nota >= 0 && nota <= 10;
}

/**
 * Clasifica las notas en aprobadas y reprobadas
 * @param {number[]} notas - Array de notas
 * @returns {Object} - Objeto con contadores de aprobadas y reprobadas
 */
function clasificarNotas(notas) {
    let aprobadas = 0;
    let reprobadas = 0;
    
    for (const nota of notas) {
        if (!esNotaValida(nota)) {
            console.warn(`Nota inválida encontrada: ${nota}. Debe estar entre 0 y 10.`);
            continue;
        }
        
        if (nota >= 7) {
            aprobadas++;
        } else {
            reprobadas++;
        }
    }
    
    return { aprobadas, reprobadas };
}

/**
 * Función principal para procesar las notas de los alumnos
 * @param {number[]} notasAlumnos - Array con las 10 notas
 */
function procesarNotasAlumnos(notasAlumnos = []) {
    if (notasAlumnos.length !== 10) {
        console.error('Error: Se deben ingresar exactamente 10 notas.');
        return;
    }
    
    const resultado = clasificarNotas(notasAlumnos);
    
    console.log('=== RESULTADO DEL ANÁLISIS DE NOTAS ===');
    console.log(`Alumnos con notas >= 7 (aprobadas): ${resultado.aprobadas}`);
    console.log(`Alumnos con notas < 7 (reprobadas): ${resultado.reprobadas}`);
    console.log(`Total de alumnos procesados: ${resultado.aprobadas + resultado.reprobadas}`);
}

// Ejemplo de uso
const notasEjemplo = [8.5, 6.2, 9.0, 7.5, 5.8, 8.0, 6.9, 9.2, 7.0, 4.5];

console.log('Ejercicio 1: Análisis de notas de alumnos');
console.log('Notas ingresadas:', notasEjemplo);
procesarNotasAlumnos(notasEjemplo);

// Exportar funciones para uso en otros módulos (si se usa Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        esNotaValida,
        clasificarNotas,
        procesarNotasAlumnos
    };
}
