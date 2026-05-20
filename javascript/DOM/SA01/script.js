const email = document.getElementById("email");
const senha = document.getElementById("senha");

const msgEmail = document.getElementById("mensagem-email");
const msgSenha = document.getElementById("mensagem-senha");
const msgFinal = document.getElementById("mensagem");

// 🔵 EMAIL em tempo real
email.addEventListener("input", function () {
    if (email.value.includes("@") && email.value.includes(".")) {
        msgEmail.textContent = "Email válido";
        msgEmail.style.color = "green";
        email.classList.add("valido");
        email.classList.remove("invalido");
    } else {
        msgEmail.textContent = "Email inválido";
        msgEmail.style.color = "red";
        email.classList.add("invalido");
        email.classList.remove("valido");
    }
});

// 🔵 SENHA em tempo real
senha.addEventListener("input", function () {
    let valor = senha.value;

    if (valor.length < 6) {
        msgSenha.textContent = "Senha fraca";
        msgSenha.style.color = "red";
        senha.classList.add("invalido");
        senha.classList.remove("valido");
    } else if (valor.length <= 10) {
        msgSenha.textContent = "Senha média";
        msgSenha.style.color = "orange";
        senha.classList.remove("invalido");
        senha.classList.remove("valido");
    } else {
        msgSenha.textContent = "Senha forte";
        msgSenha.style.color = "green";
        senha.classList.add("valido");
        senha.classList.remove("invalido");
    }
});

// 🔵 ENVIO DO FORM + ABRIR NOVA ABA
document.getElementById("formCadastro").addEventListener("submit", function (event) {
    event.preventDefault();

    if (
        msgEmail.textContent === "Email válido" &&
        msgSenha.textContent === "Senha forte"
    ) {
        msgFinal.textContent = "Cadastro realizado com sucesso!";
        msgFinal.style.color = "green";

        // 🔥 ABRE NOVA ABA
        window.open("telefone.html", "_blank");

    } else {
        msgFinal.textContent = "Corrija os erros antes de cadastrar!";
        msgFinal.style.color = "red";
    }
});

// 🔵 ADICIONAR TELEFONES DINÂMICOS

// ⚠️ CORRIGIDO (sem #)
let adicionar = document.getElementById('adicionar');
let telefones = document.getElementById('telefones');

adicionar.addEventListener('click', function() {

    let input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Digite um telefone';

    let remover = document.createElement('button');
    remover.textContent = 'Remover';

    // adiciona na tela
    telefones.appendChild(input);
    telefones.appendChild(remover);
    telefones.appendChild(document.createElement('br'));
});

// remover telefone
telefones.addEventListener('click', function(event) {
    if (event.target.tagName === 'BUTTON') {
        let input = event.target.previousElementSibling;

        telefones.removeChild(input);
        telefones.removeChild(event.target);
    }
});