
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

        if (pass.length < 6) {
            message.textContent = "A senha deve ter pelo menos 6 caracteres.";
            return;
        }

        message.textContent = "Acessando seu Dashboard...";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    });

    // ESQUECEU A SENHA

    document.getElementById("forgotLink").addEventListener("click", (event) => {

        event.preventDefault();

        message.textContent =
            "A recuperação de senha precisa ser configurada.";

    });

    // CRIAR CONTA

    document.getElementById("signupLink").addEventListener("click", (event) => {

        event.preventDefault();

        message.textContent =
            "A página de cadastro será adicionada em breve.";

    });

    // ENTRAR COM GOOGLE

    document.getElementById("googleButton").addEventListener("click", () => {

        message.textContent =
            "Configure o Firebase para ativar o acesso com Google.";

    });

});
