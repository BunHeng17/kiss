(() => {
  const slides = [...document.querySelectorAll(".slide")];
  const prev = document.getElementById("prevBtn");
  const next = document.getElementById("nextBtn");
  const counter = document.getElementById("counter");
  const sectionName = document.getElementById("sectionName");
  const fill = document.getElementById("progressFill");
  const choiceList = document.getElementById("choiceList");
  const selection = document.getElementById("selection");
  let index = 0;

  function showSlide(nextIndex) {
    index = Math.max(0, Math.min(nextIndex, slides.length - 1));
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
      slide.setAttribute("aria-hidden", i === index ? "false" : "true");
    });
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    sectionName.textContent = slides[index].dataset.name || "KISS NOTES";
    fill.style.width = `${((index + 1) / slides.length) * 100}%`;
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
  }

  prev.addEventListener("click", () => showSlide(index - 1));
  next.addEventListener("click", () => showSlide(index + 1));
  document.querySelectorAll("[data-next]").forEach(button => button.addEventListener("click", () => showSlide(index + 1)));

  document.addEventListener("keydown", event => {
    if (["ArrowRight", "PageDown"].includes(event.key)) { event.preventDefault(); showSlide(index + 1); }
    if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); showSlide(index - 1); }
    if (event.key === "Home") showSlide(0);
    if (event.key === "End") showSlide(slides.length - 1);
  });

  choiceList.addEventListener("click", event => {
    const button = event.target.closest(".choice");
    if (!button) return;
    choiceList.querySelectorAll(".choice").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    selection.textContent = `Your pick: ${button.dataset.choice} ♡`;
  });

  document.getElementById("restartBtn").addEventListener("click", () => {
    choiceList.querySelectorAll(".choice").forEach(item => item.classList.remove("selected"));
    selection.textContent = "Your favorite will appear here.";
    showSlide(1);
  });

  let touchStart = 0;
  document.getElementById("slides").addEventListener("touchstart", e => {
    touchStart = e.changedTouches[0].screenX;
  }, { passive: true });
  document.getElementById("slides").addEventListener("touchend", e => {
    const delta = e.changedTouches[0].screenX - touchStart;
    if (Math.abs(delta) > 55) showSlide(index + (delta < 0 ? 1 : -1));
  }, { passive: true });

  showSlide(0);
})();
