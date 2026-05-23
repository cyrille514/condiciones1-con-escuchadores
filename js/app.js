//  Escuchador para la caja del primer número
document.getElementById('numero1').addEventListener('input', () => {
    document.getElementById('resultado').innerText = "";
    document.getElementById('resultado').className = "text-center font-semibold text-lg text-gray-700";
});

//  Escuchador para la caja del segundo número

document.getElementById('numero2').addEventListener('input', () => {
    document.getElementById('resultado').innerText = "";
    document.getElementById('resultado').className = "text-center font-semibold text-lg text-gray-700";
});

// Escuchador principal (Click en el botón Comparar)

document.getElementById('btnComparar').addEventListener('click', () => {
    
    // Capturar los valores de los inputs y el párrafo de resultado
    
    const n1 = parseInt(document.getElementById('numero1').value, 10);
    const n2 = parseInt(document.getElementById('numero2').value, 10);
    const contenedorResultado = document.getElementById('resultado');

    // VALIDACIÓN DIRECTA: Si falta algún número, muestra el error de inmediato
    if (isNaN(n1) || isNaN(n2)) {
        contenedorResultado.innerText = "Por favor, introduce dos números enteros.";
        contenedorResultado.className = "text-center font-semibold text-lg text-red-500";
        return; 
    }

    // COMPARACIÓN DIRECTA: Estructura de control para evaluar los valores
    if (n1 > n2) {
        contenedorResultado.innerText = `El mayor es: ${n1}`;
        contenedorResultado.className = "text-center font-semibold text-lg text-green-600";
    } else if (n2 > n1) {
        contenedorResultado.innerText = `El mayor es: ${n2}`;
        contenedorResultado.className = "text-center font-semibold text-lg text-green-600";
    } else {
        contenedorResultado.innerText = "Ambos números son iguales.";
        contenedorResultado.className = "text-center font-semibold text-lg text-blue-600";
    }
});
