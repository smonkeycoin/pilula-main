const header = document.querySelector("[data-header]");
const revealItems = document.querySelectorAll(".reveal");
const rotatingWords = document.querySelectorAll(".word-rail span");

const updateHeader = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

let wordIndex = 0;

const rotateWords = () => {
  rotatingWords.forEach((word, index) => {
    word.classList.toggle("is-active", index === wordIndex);
  });
  wordIndex = (wordIndex + 1) % rotatingWords.length;
};

if (rotatingWords.length > 0) {
  rotateWords();
  window.setInterval(rotateWords, 1500);
}
