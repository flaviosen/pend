document.getElementById("conteudo").innerHTML = "<p>ola,mundo,DOM!</p>";
document.getElementById("mensagem").textContent = "texto simples,sem HTML";
document.getElementById("foto").setAttribute("src", "https://s2-g1.glbimg.com/vrvTVC0xI5iXMICTFCHNu76lHRo=/0x0:2000x2000/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2021/Q/7/aTEqAUQG6uAxLnopYa2Q/ap21280630704409.jpg")

let url = document.getElementById("link").getAttribute("href");
console.log(url);//"https://exemplo.com"

document.getElementById("caixa").style.backgroundColor = "lightblue";

document.getElementById("alerta").classList.add("destaque");

document.getElementById("alerta").classList.remove("oculto");

let novoParagrafo = document.createElement("p");
novoParagrafo.textContent = "Este é um novo parágrafo criado com JavaScript.";
document.getElementById("container").appendChild(novoParagrafo);

let novaLista = document.createElement("li");
novaLista.textContent = "item novo";
document.getElementById("lista").appendChild(novaLista);

let item = document.getElementById("item1");
document.getElementById("list").removeChild(item);