document.getElementById("calcular").addEventListener("click", () => {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const operacion = document.getElementById("operacion").value;

  let resultado;

  // Verificamos que ambos números sean válidos
  if (isNaN(num1) || isNaN(num2)) {
    alert("Por favor, ingresa valores numéricos válidos.");
    return;
  }

  // Realizamos la operación seleccionada
  if (operacion === "suma") {
    resultado = num1 + num2;
  } else if (operacion === "resta") {
    resultado = num1 - num2;
  } else if (operacion === "multiplicacion") {
    resultado = num1 * num2;
  } else if (operacion === "division") {
    if (num2 === 0) {
      alert("No se puede dividir entre cero.");
      return;
    }
    resultado = num1 / num2;
  }

  // Mostramos el resultado
  document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
});
