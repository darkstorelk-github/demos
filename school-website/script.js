// The time buttons under the drawing change the light, the clock and who is outside.
const captions = {
  morning: "Assembly in the courtyard",
  lesson: "Everyone is in class",
  break: "Break time in the courtyard",
  home: "Lessons end and students head home",
};
const buttons = document.querySelectorAll("[data-set]");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const time = button.dataset.set;
    document.body.dataset.time = time;
    document.getElementById("now").textContent = captions[time];
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  });
});
