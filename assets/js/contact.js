const FEEDBACK_MS = 3000;
const EN = document.documentElement.lang.startsWith("en");
const COPIED = EN ? "Email copied! Just paste it." : "E-mail copiado! É só colar.";
const COPY_BELOW = EN ? "Copy the address below" : "Copie o endereço abaixo";

function copyBySelection(node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
  const copied = document.execCommand("copy");
  selection.removeAllRanges();
  return copied;
}

async function copy(text, node) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyBySelection(node);
  }
}

export function initContact() {
  document.querySelectorAll("[data-copy-email]").forEach((link) => {
    const label = link.querySelector(".contact-email-label");
    const address = link.querySelector(".contact-email-address");
    const original = label.textContent;
    let timer;

    link.addEventListener("click", async () => {
      const copied = await copy(link.dataset.copyEmail, address);
      label.textContent = copied ? COPIED : COPY_BELOW;

      clearTimeout(timer);
      timer = setTimeout(() => {
        label.textContent = original;
      }, FEEDBACK_MS);
    });
  });
}
