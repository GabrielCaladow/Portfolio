// Saudação do hero conforme a hora de quem visita: "Bom dia, eu sou o / Gabriel Calado".
// O script troca só a palavra em destaque. O "Olá," / "Hi," escrito no HTML fica como reserva
// para quem está sem JavaScript (e é o que o Google lê).
// O idioma vem do <html lang>, como no feed.js: a versão em inglês usa este mesmo arquivo.
const EN = document.documentElement.lang.startsWith("en");

// Em inglês, "good night" é despedida; para cumprimentar à noite o certo é "good evening".
const GREETINGS = EN
  ? { morning: "Good morning,", afternoon: "Good afternoon,", evening: "Good evening," }
  : { morning: "Bom dia,", afternoon: "Boa tarde,", evening: "Boa noite," };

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
