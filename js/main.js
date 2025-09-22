const bars = document.getElementById("bars");
const menu = document.getElementById("menu");

bars.addEventListener("click", () => {
  menu.classList.toggle("active");
  bars.classList.toggle("active");
});




// === Counterlar ===
function animateCounter(id, target, speed = 50) {
  const el = document.getElementById(id);
  let count = 0;
  const step = Math.ceil(target / speed);

  const interval = setInterval(() => {
    count += step;
    if (count >= target) {
      count = target;
      clearInterval(interval);
    }
    el.textContent = count;
  }, 30);
}

window.addEventListener("load", () => {
  animateCounter("counter1", 50);
  animateCounter("counter2", 120);
  animateCounter("counter3", 300);
  animateCounter("counter4", 1000);
});