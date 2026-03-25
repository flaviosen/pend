let botao = document.querySelector("#botao");
let texto = document.querySelector(".texto");
botao.addEventListener("click", function() {
    texto.textContent = "texto alterado apos o clique!";
});
let input = document.querySelector("#nome");
let resultado = document.querySelector(".resultado");

input.addEventListener("input", function() {
    resultado.textContent = "O nome digitado é: " + input.value;
});