// Declaração das variáveis com valores corretos
let nome_usuario = "admin";
let senha_usuario = "1234";

// Função chamada ao clicar no botão
function validarLogin() {
    let usuarioDigitado = document.getElementById("inputUsuario").value;
    let senhaDigitada = document.getElementById("inputSenha").value;

    if (usuarioDigitado === nome_usuario && senhaDigitada === senha_usuario) {
        loginSucesso();
    } else {
        loginErro();
    }
}

// Função de sucesso
function loginSucesso() {
    alert("Usuário logado com sucesso!");
    window.location.href = "contaBancaria.html";
}

// Função de erro
function loginErro() {
    alert("Usuário e/ou senha incorretos. Tente novamente.");
}
