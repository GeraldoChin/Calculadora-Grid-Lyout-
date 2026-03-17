function adicionarCaracter(caracter) {
  const valorInput = document.querySelector(".display").value;
  document.querySelector(".display").value = valorInput + caracter;
}
function limparDisplay() {
  document.querySelector(".display").value = "";
}
function calcular() {
  const valorInput = document.querySelector(".display").value;
  document.querySelector(".display").value = eval(valorInput);
}
function inverter() {
  const valorInput = document.querySelector(".display").value;
  document.querySelector(".display").value = valorInput * -1;
}
