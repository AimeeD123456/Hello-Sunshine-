///// Titles & subtitles for each mode
const copy = {
  day: {
    title: "Hello Sunshine",
    subtitle: "Tap below to sprinkle some sunshine into your day."
  },
  night: {
    title: "Hello Moonlight",
    subtitle: "Tap below for a gentle moment to wind down."
  }
};

// Prompts for each mode
const dayPrompts = [
  "Step outside and take three deep breaths in the fresh air.",
  "Send a kind message to someone who needs to hear it today.",
  "Put on your favourite song and dance around the kitchen.",
  "Grab your favourite snack from the cupboard and enjoy it!.",
  "Find a podcast that you love and listen to it for 10 minutes.",
  " Message a friend who you haven't spoken to in a little while.",
  " Go outside and look up the sky and find your favourite cloud shape.",
  "Sit down with a cup of tea enjoy a moments rest.",
  "Go for a walk and listen to all the sounds around you."
];

const nightPrompts = [
  "Dim the lights and take five slow breaths following your breathing.",
  "Write down one thing you’re proud of today. It's been a long day!",
  "Take two mins to stretch gently and relax your shoulders.",
  "Find a recipe for hot chocolates online, sit down and enjoy it!",
  "Find your favourite book and read a few pages to relax.",
  "Find a nice cosy movie to watch and snuggle up with a blanket.",
  "Light your favourite candle and sit down with a cup of tea.",
  "Make a nice warm bath and add your favourite bath bomb.",
  "Listen to a guided meditation and relax your mind and body.",
];

// Elements
const titleEl = document.getElementById("title");
const subtitleEl = document.getElementById("subtitle");
const dayBtn = document.getElementById("dayBtn");
const nightBtn = document.getElementById("nightBtn");
const button = document.getElementById("sunshineButton");
const promptEl = document.getElementById("prompt");
const heroImage = document.getElementById("heroImage");
const cornerIcon = document.getElementById("cornerIcon");

// State
let mode = "day";
let shuffledPrompts = [];
let currentIndex = 0;

// Shuffle function
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Apply mode
function applyMode() {
  document.body.classList.toggle("night", mode === "night");

  titleEl.textContent = copy[mode].title;
  subtitleEl.textContent = copy[mode].subtitle;

  // ✅ CHANGE BUTTON TEXT BY MODE
  if (button) {
    button.textContent =
      mode === "night" ? "Choose My Wind Down" : "Choose Your Sunshine";
  }

  // Swap images for each mode
  if (heroImage) {
    heroImage.src = mode === "night" ? "Moon.gif" : "sunshine.gif";
  }

  if (cornerIcon) {
    cornerIcon.src = mode === "night" ? "Star.png" : "small-icon.png";
  }

  shuffledPrompts = [];
  currentIndex = 0;
  promptEl.innerHTML = "";
  promptEl.classList.add("hidden");

  // Update active button
  if (mode === "day") {
    dayBtn.classList.add("active");
    nightBtn.classList.remove("active");
  } else {
    nightBtn.classList.add("active");
    dayBtn.classList.remove("active");
  }

  localStorage.setItem("mode", mode);
}

// Button events
dayBtn.addEventListener("click", () => {
  mode = "day";
  applyMode();
});

nightBtn.addEventListener("click", () => {
  mode = "night";
  applyMode();
});

button.addEventListener("click", () => {
  const prompts = mode === "day" ? dayPrompts : nightPrompts;

  if (shuffledPrompts.length === 0 || currentIndex >= shuffledPrompts.length) {
    shuffledPrompts = [...prompts];
    shuffle(shuffledPrompts);
    currentIndex = 0;
  }

  promptEl.innerHTML = "";

  const promptItem = document.createElement("div");
  promptItem.className = "prompt-item";
  promptItem.textContent = shuffledPrompts[currentIndex];

  currentIndex++;

  promptEl.classList.remove("hidden");
  promptEl.appendChild(promptItem);
});

// Load saved mode
const savedMode = localStorage.getItem("mode");
if (savedMode === "night") {
  mode = "night";
}
applyMode();
