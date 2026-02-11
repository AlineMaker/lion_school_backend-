const cursos = document.querySelectorAll(".curso");

cursos.forEach(botao => {
  botao.addEventListener("click", () => {
    alert("Você selecionou o curso: " + botao.textContent);
  });
});