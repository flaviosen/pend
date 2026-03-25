let agora = new Date();
console.log(agora);

function mostrarDataHora() {
    let data = new Date();

    console.log("Dia Atual:", data.getDate());
    console.log("Mês Atual:", data.getMonth() + 1);
    console.log("Ano Atual:", data.getFullYear());
    console.log("Hora Atual:", data.getHours());
    console.log("Minutos Atuais:", data.getMinutes());
    console.log("Segundos Atuais:", data.getSeconds());
    console.log("Desafio: Hora/Minutos/Segundos - Dias/Meses/Anos") 
    console.log("Data Completa:", data.toLocaleString());
}

mostrarDataHora();

function calcularOperacoes(numero) {
    console.log("Raiz", Math.sqrt(numero));
    console.log("Número inteiro mais próximo", Math.round(numero));
    console.log("Número arredondado para cima", Math.ceil(numero));
    console.log("Número arredondado para baixo", Math.floor(numero));
}

calcularOperacoes(7.2);


function analisarTexto(texto) {
    console.log("Tamanho do texto:", texto.length);
    console.log("Texto em maiúsculas:", texto.toUpperCase());
    console.log("Texto em minúsculas:", texto.toLowerCase());
}

analisarTexto("JavaScript")

function oQueFazEssaFuncao(frase) {
    console.log(frase.includes("JavaScript"));
}

oQueFazEssaFuncao("Eu Estudo JavaScript");

function eEssaAqui(nome,Curso) {
    return "Aluno: " + nome + " | Curso: " + Curso;
}

console.log(eEssaAqui("flavio", "Front-End"));