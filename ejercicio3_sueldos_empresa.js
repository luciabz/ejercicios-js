/**
 * Ejercicio 3: En una empresa trabajan 5 empleados cuyos sueldos oscilan entre $100 y $500.
 * Realizar un programa que lea los sueldos que cobra cada empleado e informe cuántos empleados
 * cobran entre $100 y $300 y cuántos cobran más de $300. Además el programa deberá informar el
 * importe que gasta la empresa en sueldos al personal.
 */

/**
 * Valida si un sueldo está en el rango válido
 * @param {number} sueldo - El sueldo a validar
 * @returns {boolean} - True si el sueldo es válido
 */
function esSueldoValido(sueldo) {
    return typeof sueldo === 'number' && sueldo >= 100 && sueldo <= 500;
}

/**
 * Clasifica empleados por rango salarial y calcula totales
 * @param {number[]} sueldos - Array de sueldos de empleados
 * @returns {Object} - Objeto con estadísticas salariales
 */
function analizarSueldos(sueldos) {
    let empleadosBajoSueldo = 0; // $100 - $300
    let empleadosAltoSueldo = 0; // > $300
    let totalGastos = 0;
    const sueldosValidos = [];
    
    for (const sueldo of sueldos) {
        if (!esSueldoValido(sueldo)) {
            console.warn(`Sueldo inválido: $${sueldo}. Debe estar entre $100 y $500.`);
            continue;
        }
        
        sueldosValidos.push(sueldo);
        totalGastos += sueldo;
        
        if (sueldo >= 100 && sueldo <= 300) {
            empleadosBajoSueldo++;
        } else if (sueldo > 300) {
            empleadosAltoSueldo++;
        }
    }
    
    return {
        empleadosBajoSueldo,
        empleadosAltoSueldo,
        totalGastos,
        sueldosValidos,
        promedioSueldo: sueldosValidos.length > 0 ? totalGastos / sueldosValidos.length : 0
    };
}

/**
 * Procesa la información salarial de la empresa
 * @param {number[]} sueldosEmpleados - Array con los 5 sueldos
 */
function procesarSueldosEmpresa(sueldosEmpleados = []) {
    if (sueldosEmpleados.length !== 5) {
        console.error('Error: Se deben ingresar exactamente 5 sueldos de empleados.');
        return;
    }
    
    const analisis = analizarSueldos(sueldosEmpleados);
    
    console.log('=== ANÁLISIS SALARIAL DE LA EMPRESA ===');
    console.log(`Sueldos ingresados: ${sueldosEmpleados.map(s => `$${s}`).join(', ')}`);
    console.log('\n--- Distribución por rangos ---');
    console.log(`Empleados con sueldo entre $100 y $300: ${analisis.empleadosBajoSueldo}`);
    console.log(`Empleados con sueldo mayor a $300: ${analisis.empleadosAltoSueldo}`);
    console.log('\n--- Información financiera ---');
    console.log(`Total gastado en sueldos: $${analisis.totalGastos}`);
    console.log(`Sueldo promedio: $${analisis.promedioSueldo.toFixed(2)}`);
    console.log(`Empleados procesados: ${analisis.sueldosValidos.length} de ${sueldosEmpleados.length}`);
    
    return analisis;
}

/**
 * Genera sueldos aleatorios para testing
 * @param {number} cantidad - Cantidad de sueldos a generar
 * @returns {number[]} - Array de sueldos aleatorios
 */
function generarSueldosAleatorios(cantidad = 5) {
    const sueldos = [];
    for (let i = 0; i < cantidad; i++) {
        // Generar sueldo aleatorio entre 100 y 500
        const sueldo = Math.floor(Math.random() * 401) + 100;
        sueldos.push(sueldo);
    }
    return sueldos;
}

// Ejemplo de uso
console.log('Ejercicio 3: Análisis de sueldos de empleados');

// Ejemplo con datos predefinidos
const sueldosEjemplo = [250, 450, 180, 320, 275];
procesarSueldosEmpresa(sueldosEjemplo);

console.log('\n--- Ejemplo con sueldos aleatorios ---');
const sueldosAleatorios = generarSueldosAleatorios();
procesarSueldosEmpresa(sueldosAleatorios);

// Exportar funciones para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        esSueldoValido,
        analizarSueldos,
        procesarSueldosEmpresa,
        generarSueldosAleatorios
    };
}
