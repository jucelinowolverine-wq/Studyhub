
document.addEventListener("DOMContentLoaded", () => {

    const password = document.getElementById("password");

    const togglePassword = document.getElementById("togglePassword");

    const loginForm = document.getElementById("loginForm");

    const message = document.getElementById("formMessage");


    // MOSTRAR E OCULTAR SENHA

    togglePassword.addEventListener("click", () => {

        const showing = password.type === "text";

        password.type = showing ? "password" : "text";

        togglePassword.setAttribute(
            "aria-label",
            showing ? "Mostrar senha" : "Ocultar senha"
        );

        togglePassword.textContent = showing ? "◉" : "◎";

    });


    // BOTÃO ENTRAR

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();

        const pass = password.value;

        if (!email || !pass) {

            message.textContent = "Preencha seu e-mail e sua senha.";

            return;

        }

        message.textContent =
            "Formulário preenchido! Conecte um sistema de autenticação para entrar.";

    });


    // ESQUECEU A SENHA

    document.getElementById("forgotLink").addEventListener("click", (event) => {

        event.preventDefault();

        message.textContent =
            "A recuperação de senha precisa ser configurada no sistema de autenticação.";

    });


    // CRIAR CONTA

    document.getElementById("signupLink").addEventListener("click", (event) => {

        event.preventDefault();

        message.textContent =
            "A página de cadastro será adicionada quando você criar essa tela.";

    });


    // ENTRAR COM GOOGLE

    document.getElementById("googleButton").addEventListener("click", () => {

        message.textContent =
            "O acesso com Google precisa ser configurado no Firebase ou em outro serviço de autenticação.";

    });

});
