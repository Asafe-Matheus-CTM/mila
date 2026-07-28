const START_DATE = new Date(2026, 5, 28); // 28 de junho de 2026

const REASONS = [
  "O seu riso, que resolve qualquer dia ruim.",
  "A forma como você me escuta de verdade.",
  "As nossas conversas que não têm hora para acabar.",
  "Você me faz querer ser uma pessoa melhor, sem esforço.",
  "O jeito que a sua mão encaixa na minha.",
  "Porque com você até o silêncio é bom.",
];

/* pétalas caindo */
(function petals() {
  const box = document.querySelector(".petals");
  const glyphs = ["♥", "❀", "✿", "❤"];
  for (let i = 0; i < 26; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.textContent = glyphs[i % glyphs.length];
    p.style.left = Math.random() * 100 + "vw";
    p.style.fontSize = 12 + Math.random() * 18 + "px";
    p.style.animationDuration = 9 + Math.random() * 12 + "s";
    p.style.animationDelay = -Math.random() * 20 + "s";
    p.style.opacity = String(0.35 + Math.random() * 0.5);
    box.appendChild(p);
  }
})();

const envelope = document.getElementById("envelope");
const stage = document.getElementById("stage");
const letter = document.getElementById("letter");
const againBtn = document.getElementById("againBtn");

function fillLetter() {
  const now = new Date();
  const days = Math.max(1, Math.round((now - START_DATE) / 86400000));
  document.getElementById("dateLine").textContent = now.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  document.getElementById("counter").textContent =
    days + (days === 1 ? " dia" : " dias") + " de nós — e apenas o começo";

  const ul = document.getElementById("reasons");
  ul.innerHTML = "";
  REASONS.forEach(function (text, i) {
    const li = document.createElement("li");
    li.textContent = text;
    li.style.animationDelay = 0.12 * i + "s";
    ul.appendChild(li);
  });
}

function openLetter() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  setTimeout(function () {
    stage.hidden = true;
    letter.hidden = false;
    fillLetter();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 750);
}

envelope.addEventListener("click", openLetter);
envelope.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openLetter();
  }
});

againBtn.addEventListener("click", function () {
  letter.hidden = true;
  stage.hidden = false;
  envelope.classList.remove("open");
});
