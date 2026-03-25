
function horaAtual() {
    let data = new Date();
    let hora = data.getHours() + ":" + data.getMinutes();
    console.log("Hora atual:", hora);
}

horaAtual();

let a = prompt("Digite um número: ");
let b = prompt("Digite outro número: ");

function somaMedia(a, b) {
    console.log("Soma:", a + b);
    console.log("Média:", (a + b) / 2);
}
somaMedia(a, b);

let nome = prompt("Digite um nome: ")

function infoNome(nome) {
    console.log("Total de letras:", nome.length);
    console.log("Maiúsculo:", nome.toUpperCase());
}
infoNome(nome)

function temHTML(frase) {
    console.log(
        frase.includes("HTML")
        ? "Contém a palavra HTML"
        : "Não contém a palavra HTML"
    );
}

