const slots = document.querySelectorAll(".slot");

slots.forEach(slot => {
  slot.addEventListener("click", () => {
    slots.forEach(s => s.classList.remove("selected"));
    if (!slot.classList.contains("locked")) {
      slot.classList.add("selected");
    }
  });
});
