// Saudação do hero conforme a hora de quem visita: bom dia, boa tarde ou boa noite.
// O texto escrito no HTML fica como reserva para quem está sem JavaScript (e é o que o Google lê).
// O idioma vem do <html lang>, como no feed.js: a versão em inglês usa este mesmo arquivo.
const EN = document.documentElement.lang.startsWith("en");

// Em inglês, "good night" é despedida; para cumprimentar à noite o certo é "good evening".
const GREETINGS = EN
  ? {
      morning: "Good morning, welcome to my portfolio!",
      afternoon: "Good afternoon, welcome to my portfolio!",
      evening: "Good evening, welcome to my portfolio!",
    }
  : {
      morning: "Bom dia! Seja bem-vindo(a) ao meu portfólio.",
      afternoon: "Boa tarde! Seja bem-vindo(a) ao meu portfólio.",
      evening: "Boa noite! Seja bem-vindo(a) ao meu portfólio.",
    };

// Manhã das 5h às 11h59, tarde das 12h às 17h59, noite das 18h às 4h59.
function periodOf(hour) {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";
  return "evening";
}

export function initGreeting() {
  const target = document.querySelector("[data-greeting]");
  if (target) target.textContent = GREETINGS[periodOf(new Date().getHours())];
}
