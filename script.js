// Captura o formulário
document.getElementById("formContato").addEventListener("submit", function (event) {

    // impede envio real do formulário
    event.preventDefault();

    // pegar valores dos campos
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    // verificar se os campos estão preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    // validação simples de email
    let validarEmail = /\S+@\S+\.\S+/;

    if (!validarEmail.test(email)) {
        alert("Digite um e-mail válido!");
        return;
    }

    // mensagem de sucesso
    alert("Mensagem enviada com sucesso!");

    // limpar formulário
    document.getElementById("formContato").reset();

});