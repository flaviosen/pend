// VALIDAR EMAIL
function validarEmail() {
    let email = document.getElementById("email").value;
    let msg = document.getElementById("msgEmail");

    if (email.includes("@") && email.includes(".")) {
        msg.textContent = "E-mail válido!";
        msg.className = "verde";
    } else {
        msg.textContent = "E-mail inválido!";
        msg.className = "vermelho";
    }
}

// SENHA EM TEMPO REAL
let senhaInput = document.getElementById("senha");
let msgSenha = document.getElementById("msgSenha");

senhaInput.addEventListener("input", function () {
    let senha = senhaInput.value;

    if (senha.length < 6) {
        msgSenha.textContent = "Senha fraca";
        msgSenha.className = "vermelho";
    } 
    else if (senha.length <= 10) {
        msgSenha.textContent = "Senha aceitável";
        msgSenha.className = "laranja";
    } 
    else {
        msgSenha.textContent = "Senha forte";
        msgSenha.className = "verde";
    }
});