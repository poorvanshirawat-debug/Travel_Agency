// TAB FUNCTIONALITY
const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});


// SCROLL ANIMATIONS
ScrollReveal().reveal(".timeline-card", {
  distance: "40px",
  duration: 800,
  interval: 120,
  origin: "bottom"
});

ScrollReveal().reveal(".guide-card, .attraction-card", {
  distance: "40px",
  duration: 800,
  interval: 150,
  origin: "bottom"
});
