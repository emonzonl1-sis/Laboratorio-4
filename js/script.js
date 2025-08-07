// Función para obtener y validar los valores ingresados por el usuario
function obtenerValores() {
  // Obtener el valor del input con id "num1" y quitar espacios
  const num1 = document.getElementById("num1").value.trim();
  // Obtener el valor del input con id "num2" y quitar espacios
  const num2 = document.getElementById("num2").value.trim();

  // Validar si alguno de los campos está vacío
  if (num1 === "" || num2 === "") {
    mostrarResultado("Error: Ambos campos son obligatorios"); // Mostrar mensaje de error
    throw new Error("Campos vacíos"); // Detener ejecución lanzando una excepción
  }

  // Convertir los valores a números de punto flotante
  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);

  // Validar si los valores no son números válidos
  if (isNaN(n1) || isNaN(n2)) {
    mostrarResultado("Error: Ingrese números válidos"); // Mostrar mensaje de error
    throw new Error("Entrada no válida"); // Detener ejecución lanzando una excepción
  }

  // Retornar los dos valores numéricos como un objeto
  return { n1, n2 };
}

// Función para mostrar el resultado en pantalla y alertar al usuario
function mostrarResultado(texto) {
  // Mostrar el resultado en el elemento con id "resultado"
  document.getElementById("resultado").innerText = "Resultado: " + texto;
  // Mostrar también una ventana emergente (alerta) con el mismo texto
  alert(texto);
}

// Evento para el botón de suma
document.getElementById("btnSumar").addEventListener("click", () => {
  const { n1, n2 } = obtenerValores(); // Obtener los valores ingresados
  mostrarResultado(n1 + n2); // Mostrar la suma
});

// Evento para el botón de resta
document.getElementById("btnRestar").addEventListener("click", () => {
  const { n1, n2 } = obtenerValores(); // Obtener los valores ingresados
  mostrarResultado(n1 - n2); // Mostrar la resta
});

// Evento para el botón de multiplicación
document.getElementById("btnMultiplicar").addEventListener("click", () => {
  const { n1, n2 } = obtenerValores(); // Obtener los valores ingresados
  mostrarResultado(n1 * n2); // Mostrar la multiplicación
});

// Evento para el botón de división
document.getElementById("btnDividir").addEventListener("click", () => {
  const { n1, n2 } = obtenerValores(); // Obtener los valores ingresados

  // Validar si el segundo número es 0 para evitar división por cero
  if (n2 === 0) {
    mostrarResultado("Error: División por cero"); // Mostrar mensaje de error
  } else {
    mostrarResultado(n1 / n2); // Mostrar la división si es válida
  }
});
