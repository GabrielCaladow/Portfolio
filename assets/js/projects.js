// "Carregar mais projetos": os cards marcados com data-project-extra ficam
// escondidos até o clique. Sem JavaScript, nada se esconde e o botão não aparece.
export function initMoreProjects() {
  const button = document.querySelector("[data-more-projects]");
  const extras = [...document.querySelectorAll("[data-project-extra]")];
  if (!button || !extras.length) return;

  extras.forEach((item) => {
    item.hidden = true;
  });
  button.hidden = false;

  button.addEventListener("click", () => {
    extras.forEach((item, index) => {
      item.hidden = false;
      // Cada card entra um pouco depois do anterior.
      item.style.setProperty("--delay", `${index * 90}ms`);
      item.classList.add("is-revealed");
    });
    button.hidden = true;
    // O foco vai para o primeiro card novo, para quem navega pelo teclado não se perder.
    extras[0].querySelector("a")?.focus();
  });
}
