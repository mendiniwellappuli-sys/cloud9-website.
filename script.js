// CLOUD 9 front-end interactions. Rewards are a local demo, not a live loyalty system.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "×" : "☰";
    });
  }

  const glass = document.getElementById("colourGlass");
  const label = document.getElementById("colourLabel");
  const limeButton = document.getElementById("limeButton");
  const resetColour = document.getElementById("resetColour");
  if (glass && limeButton && resetColour) {
    limeButton.addEventListener("click", () => {
      glass.classList.add("changed");
      if (label) label.textContent = "CITRUS VIOLET";
      limeButton.textContent = "✓ Lime added";
      limeButton.disabled = true;
      limeButton.style.opacity = ".7";
    });
    resetColour.addEventListener("click", () => {
      glass.classList.remove("changed");
      if (label) label.textContent = "BOTANICAL BLUE";
      limeButton.textContent = "＋ Add a squeeze of lime";
      limeButton.disabled = false;
      limeButton.style.opacity = "1";
    });
  }

  const grid = document.getElementById("stampGrid");
  if (grid) {
    const key = "cloud9-demo-bottle-count";
    let count = Math.max(0, Math.min(10, Number(localStorage.getItem(key) || 0)));
    const number = document.getElementById("progressNumber");
    const message = document.getElementById("progressMessage");
    const fill = document.getElementById("progressFill");
    const unlocked = document.getElementById("rewardUnlocked");
    const add = document.getElementById("addDemoBottle");
    const reset = document.getElementById("resetDemo");

    function render() {
      grid.innerHTML = "";
      for (let i = 1; i <= 10; i++) {
        const stamp = document.createElement("div");
        stamp.className = "stamp" + (i <= count ? " filled" : "");
        stamp.innerHTML = (i <= count ? "✓" : "☁") + `<small>${String(i).padStart(2, "0")}</small>`;
        grid.appendChild(stamp);
      }
      if (number) number.textContent = `${count} / 10`;
      if (fill) fill.style.width = `${count * 10}%`;
      if (message) message.textContent = count === 10 ? "You've collected all 10 demo bottles!" : count === 0 ? "Your first bottle is waiting." : `You're only ${10 - count} bottle${10 - count === 1 ? "" : "s"} away from your free CLOUD 9!`;
      if (unlocked) unlocked.hidden = count < 10;
      if (add) {
        add.disabled = count >= 10;
        add.textContent = count >= 10 ? "✓ Demo reward unlocked" : "＋ Add a demo bottle";
        add.style.opacity = count >= 10 ? ".65" : "1";
      }
      localStorage.setItem(key, String(count));
    }
    if (add) add.addEventListener("click", () => { if (count < 10) { count++; render(); } });
    if (reset) reset.addEventListener("click", () => { count = 0; render(); });
    render();
  }
});