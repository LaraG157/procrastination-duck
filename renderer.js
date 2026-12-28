const LINES = {
  happy: "Quack! Look at you go.",
  worried: "Um... is that for uni?",
  devastated: "I believed in you. QUACK.",
};

const bubble = document.getElementById('bubble');

window.duck.onMood(({ mood, face }) => {
  document.body.dataset.face = face;
  document.getElementById('meter').value = mood;
  bubble.textContent = LINES[face];
});

window.duck.onProblem(() => {
  bubble.textContent = "I can't see your windows. Check the terminal.";
});

document.getElementById('pet').addEventListener('click', () => window.duck.openStats());
document.getElementById('quit').addEventListener('click', () => window.duck.quit());
