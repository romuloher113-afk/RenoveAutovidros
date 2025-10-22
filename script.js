// Função de contagem animada
function animateCount(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const counter = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(counter);
    }
    if (element.getAttribute("data-target") === "95") {
      element.textContent = Math.floor(start) + "%";
    } else {
      element.textContent = Math.floor(start).toLocaleString("pt-BR");
    }
  }, 16);
}

// Observador para iniciar animação de contadores
function initCounterObserver() {
  const counters = document.querySelectorAll(".contador");
  const observerCounters = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(
            entry.target,
            parseInt(entry.target.getAttribute("data-target"))
          );
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observerCounters.observe(el));
}

// Observador para animações de fade-in
function initFadeInObserver() {
  const elementos = document.querySelectorAll(
    ".card, .qualidade, .indicadores, .faq-section"
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.2 }
  );

  elementos.forEach((el) => observer.observe(el));
}

// Inicializa o WebChat do Botpress
function initBotpressWebChat() {
  window.botpressWebChat = window.botpressWebChat || {};
  window.botpressWebChat.init({
    configUrl:
      "https://files.bpcontent.cloud/2025/10/17/23/20251017232212-HXS09MMP.json",
    botName: "Renove Assistente Virtual",
    composerPlaceholder: "Digite sua mensagem...",
    botConversationDescription:
      "Olá! Sou o assistente virtual da Renove Auto Vidros. Como posso te ajudar hoje?",
    themeColor: "#e30613",
    textColorOnBackground: "#ffffff",
    backgroundColor: "#000000",
    enableReset: true,
    layoutWidth: "400px",
    layoutHeight: "600px",
    showCloseButton: true,
    hideWidget: false,
    lazySocket: true,
  });

  // Garante que o widget abra automaticamente quando carregado
  if (window.botpressWebChat && window.botpressWebChat.onEvent) {
    window.botpressWebChat.onEvent(
      function (event) {
        if (event.type === "LIFECYCLE.LOADED") {
          try {
            window.botpressWebChat.sendEvent({ type: "show" });
          } catch (e) {
            console.warn("Botpress sendEvent falhou:", e);
          }
        }
      },
      ["LIFECYCLE.LOADED"]
    );
  }
}

// Inicializa todas as funcionalidades
function init() {
  initCounterObserver();
  initFadeInObserver();
  initBotpressWebChat();
}

// Aguarda o carregamento completo do DOM
document.addEventListener("DOMContentLoaded", init);
   

    