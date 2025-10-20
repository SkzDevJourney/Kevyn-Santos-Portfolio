// Validação do formulário 
const form = document.getElementById("formContato");

if (form) {
  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const mensagem = document.getElementById("mensagem");
  const mensagemSucesso = document.getElementById("mensagemSucesso");

  // Campos de erros
  const erroNome = document.getElementById("erroNome");
  const erroEmail = document.getElementById("erroEmail");
  const erroMensagem = document.getElementById("erroMensagem");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Limpa mensagens de erro
    erroNome.textContent = "";
    erroEmail.textContent = "";
    erroMensagem.textContent = "";
    mensagemSucesso.textContent = "";

    let valido = true;

    if (nome.value.trim() === "") {
      erroNome.textContent = "Por favor, preencha o nome.";
      valido = false;
    }

    if (email.value.trim() === "") {
      erroEmail.textContent = "Por favor, preencha o e-mail.";
      valido = false;
    } else if (!email.value.includes("@") || !email.value.includes(".")) {
      erroEmail.textContent = "Informe um e-mail válido.";
      valido = false;
    }

    if (mensagem.value.trim() === "") {
      erroMensagem.textContent = "Por favor, digite sua mensagem.";
      valido = false;
    }

    if (valido) {
      mensagemSucesso.textContent = "Mensagem enviada com sucesso!";
      form.reset();
    }
  });
}

// Dark Mode 
const toggleButton = document.getElementById("toggleDarkMode");

if (toggleButton) {
  // Aplica o dark mode automaticamente se já estava ativado
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
    toggleButton.textContent = "☀️ Modo Claro";
  }

  toggleButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      toggleButton.textContent = "☀️ Modo Claro";
      localStorage.setItem("darkMode", "enabled");
    } else {
      toggleButton.textContent = "🌙 Modo Escuro";
      localStorage.setItem("darkMode", "disabled");
    }
  });
}
