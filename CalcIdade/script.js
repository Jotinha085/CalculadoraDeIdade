document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("calcularBtn");

  btn.addEventListener("click", function () {
    const birthInput = document.getElementById("birthdate").value;
    const resultado = document.getElementById("resultado");

    if (!birthInput) {
      resultado.textContent = "Por favor, insira sua data de nascimento.";
      return;
    }

    const hoje = new Date();
    const nascimento = new Date(birthInput);

    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mesAtual = hoje.getMonth();
    const diaAtual = hoje.getDate();
    const mesNascimento = nascimento.getMonth();
    const diaNascimento = nascimento.getDate();

    if (
      mesAtual < mesNascimento ||
      (mesAtual === mesNascimento && diaAtual < diaNascimento)
    ) {
      idade--;
    }

    resultado.textContent = `Sua idade é ${idade} anos.`;
  });
});
