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

// "Voltar aos projetos" nos cases. Se a página anterior desta aba é a home, o clique
// volta no histórico: a home reaparece do jeito que ficou (rolagem e projetos abertos)
// e a capa faz o caminho inverso da ida, até o mesmo card. Sem a home logo atrás
// (case aberto por um link direto ou em outra aba), o link abre a home normalmente.
export function initBackToProjects() {
  const links = document.querySelectorAll("[data-back-to-projects]");
  if (!links.length || !("navigation" in window)) return;

  // "/" e "/index.html" são a mesma página.
  const pageOf = (url) => new URL(url).pathname.replace(/index\.html$/, "");

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      // Ctrl, Cmd ou Shift + clique abre outra aba ou janela: isso fica com o navegador.
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      const previous = navigation.entries()[navigation.currentEntry.index - 1];
      if (!previous?.url || pageOf(previous.url) !== pageOf(link.href)) return;

      event.preventDefault();
      navigation.back();
    });
  });
}
