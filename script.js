function countWord() {
  // Get user inputs
  let sentence = document.getElementById("sentenceInput").value.toLowerCase();
  let wordtofind = document.getElementById("wordInput").value.toLowerCase().trim();

  // ✅ Remove punctuation from input word
  wordtofind = wordtofind.replace(/[.,!?;:'"()\[\]{}]/g, "");

  // ✅ Remove punctuation from sentence and split into words
  let words = sentence
    .replace(/[.,!?;:'"()\[\]{}]/g, "")  // remove punctuation
    .split(/\s+/);                      // split by spaces

  let count = 0;

  // ✅ Count how many times word appears
  for (let i = 0; i < words.length; i++) {
    if (words[i] === wordtofind) {
      count++;
    }
  }

  // ✅ Show result
  document.getElementById("result").textContent =
    `The word "${wordtofind}" appears ${count} time(s).`;
}

// 🌗 Toggle dark/light mode manually
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  const icon = document.querySelector("#toggleMode i");
  icon.className = document.body.classList.contains("dark") ? "fas fa-sun" : "fas fa-moon";
}

// 🖥️ Detect and apply system theme on load
function applySystemTheme() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (prefersDark) {
    document.body.classList.add("dark");
    document.querySelector("#toggleMode i").className = "fas fa-sun";
  } else {
    document.body.classList.remove("dark");
    document.querySelector("#toggleMode i").className = "fas fa-moon";
  }
}

// 🔁 Call on page load
applySystemTheme();
