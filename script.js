// Exibir a data atual
const data = new Date();

document.getElementById("data").textContent =
    data.toLocaleDateString("pt-BR");

// Mostrar ou esconder o restante da notícia
const botao = document.getElementById("btn");
const texto = document.getElementById("extra");

botao.addEventListener("click", () => {

    if (texto.style.display === "block") {
        texto.style.display = "none";
        botao.textContent = "Ler mais";
    } else {
        texto.style.display = "block";
        botao.textContent = "Ler menos";
    }

});