// Quando a pessoa escolhe um idioma no header, a escolha vale mais que o idioma do navegador.
// O Netlify lê o cookie nf_lang na regra "Language=en" do _redirects: com "pt" gravado,
// quem tem o navegador em inglês continua no português ao voltar para a página inicial.
const ONE_YEAR = 60 * 60 * 24 * 365;

export function initLang() {
  document.querySelectorAll(".lang-option[hreflang]").forEach((link) => {
    link.addEventListener("click", () => {
      const lang = link.hreflang.startsWith("en") ? "en" : "pt";
      document.cookie = `nf_lang=${lang}; path=/; max-age=${ONE_YEAR}; SameSite=Lax; Secure`;
    });
  });
}
