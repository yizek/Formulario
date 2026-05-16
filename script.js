
var form = document.getElementById("form-cadastro");
var nome = document.getElementById("nome");
var email = document.getElementById("email");
var senha = document.getElementById("senha");
var mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    var n = nome.value.trim();
    var em = email.value.trim();
    var s = senha.value.trim();

    if (n === "" || em === "" || s === "") {
        mensagem.textContent = "Se cadastre";
        mensagem.classList.remove("ok");
        return;
    }

    mensagem.textContent = "Cadastro enviado com sucesso!";
    mensagem.classList.add("ok");
});
