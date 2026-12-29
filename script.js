let contador = 0;
const textoContador = document.getElementById("contador");
const botaoClicar = document.getElementById("clicar");
const botaoZerar = document.getElementById("zerar");

botaoClicar.addEventListener("click", function () {
    contador++;
    textoContador.textContent = contador;
});

botaoZerar.addEventListener("click", function () {
    contador = 0;
    textoContador.textContent = contador;
});