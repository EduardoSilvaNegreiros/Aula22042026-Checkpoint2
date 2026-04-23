const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (eventoFormulario) {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const idade = document.getElementById("idade").value;

  const erro = document.getElementById("erro");
  erro.textContent = "";

  if (nome === "") {
    eventoFormulario.preventDefault();
    erro.textContent = "Nome não pode estar vazio";
    return;
  }

  if (!email.includes("@")) {
    eventoFormulario.preventDefault();
    erro.textContent = "Email inválido";
    return;
  }

  if (idade <= 0) {
    eventoFormulario.preventDefault();
    erro.textContent = "Idade deve ser maior que 0";
    return;
  }
});