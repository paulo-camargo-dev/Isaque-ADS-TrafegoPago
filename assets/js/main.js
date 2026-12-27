const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".service-card");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;

    cards.forEach((card) => {
      card.classList.toggle(
        "hidden",
        category !== "all" && card.dataset.category !== category
      );
    });
  });
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("open");
      const faqButton = faq.querySelector("button");
      faqButton.setAttribute("aria-expanded", "false");
      faqButton.querySelector("b").textContent = "+";
    });

    if (!isOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("b").textContent = "−";
    }
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealTargets = document.querySelectorAll(
  ".section-heading, .service-card, .process-grid article, .testimonial, .faq-item"
);

if ("IntersectionObserver" in window) {
  revealTargets.forEach((target) => target.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
}

const viewCount = document.querySelector("#view-count");

async function updateViewCount() {
  if (!viewCount) return;

  try {
    const response = await fetch("/api/views", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store"
    });

    if (!response.ok) throw new Error("Não foi possível atualizar o contador");
    const data = await response.json();
    viewCount.textContent = Number(data.views).toLocaleString("pt-BR");
  } catch {
    const fallback = Number(localStorage.getItem("isaqueAdsViews") || 0) + 1;
    localStorage.setItem("isaqueAdsViews", String(fallback));
    viewCount.textContent = fallback.toLocaleString("pt-BR");
  }
}

updateViewCount();

const heroCoin = document.querySelector("#hero-coin");

if (heroCoin) {
  window.setInterval(() => {
    heroCoin.classList.toggle("flipped");
  }, 4000);
}
