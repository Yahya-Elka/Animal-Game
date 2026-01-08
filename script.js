// les element
const home = document.getElementById("home");
const game = document.getElementById("game");
const startBtn = document.getElementById("startBtn");

const animalImage = document.getElementById("animalImage");
const choiceButtons = document.querySelectorAll(".choice");
const feedback = document.getElementById("feedback");

const soundToggle = document.getElementById("soundToggle");

// la list des animaux
const animals = [
   { name: "قط", image: "cat.png", sound: "cat.mp3" },
  { name: "كلب", image: "dog.png", sound: "dog.mp3" },
  { name: "أسد", image: "lion.png", sound: "lion.mp3" },
  { name: "بقرة", image: "cow.png", sound: "cow.mp3" },
  { name: "حصان", image: "horse.png", sound: "horse.mp3" },
  { name: "ماعز", image: "goat.png", sound: "goat.mp3" },
  { name: "خروف", image: "sheep.png", sound: "sheep.mp3" },
  { name: "دجاجة", image: "chicken.png", sound: "chicken.mp3" },
  { name: "بط", image: "duck.png", sound: "duck.mp3" },
  { name: "غزال", image: "deer.png", sound: "deer.mp3" },
  { name: "فيل", image: "elephant.png", sound: "elephant.mp3" },
  { name: "زرافة", image: "giraffe.png", sound: "giraffe.mp3" },
  { name: "قرد", image: "monkey.png", sound: "monkey.mp3" },
  { name: "نمر", image: "tiger.png", sound: "tiger.mp3" },
  { name: "ثعلب", image: "fox.png", sound: "fox.mp3" },
  { name: "باندا", image: "panda.png", sound: "panda.mp3" },
  { name: "بطريق", image: "penguin.png", sound: "penguin.mp3" },
  { name: "دلفين", image: "dolphin.png", sound: "dolphin.mp3" },
  { name: "سلحفاة", image: "turtle.png", sound: "turtle.mp3" },
  { name: "أرنب", image: "rabbit.png", sound: "rabbit.mp3" },
];

let currentAnimal = null;

// start jeux
startBtn.addEventListener("click", () => {
  home.classList.add("hidden");
  game.classList.remove("hidden");
  loadNewAnimal();
});

// installe les animaux
function loadNewAnimal() {
  feedback.textContent = "";
  feedback.className = "feedback";

  currentAnimal = animals[Math.floor(Math.random() * animals.length)];

  animalImage.src = currentAnimal.image;
  animalImage.style.animation = "popIn 0.6s ease"; // Animation des images

  const options = generateOptions(currentAnimal.name);
  choiceButtons.forEach((btn, index) => {
    btn.textContent = options[index];
    btn.disabled = false;
  });
}

// prepare des noms
function generateOptions(correctName) {
  let names = animals.map(a => a.name).filter(n => n !== correctName);
  let wrong = names.sort(() => 0.5 - Math.random()).slice(0,3);
  let options = [...wrong, correctName];
  return options.sort(() => 0.5 - Math.random());
}

// button
choiceButtons.forEach(button => {

  // Click
  button.addEventListener("click", () => {
    const selected = button.textContent;

    if (selected === currentAnimal.name) {
      feedback.textContent = "🎉 Bravo!";
      feedback.classList.add("success");
      disableButtons();

      setTimeout(loadNewAnimal, 1200);
    } else {
      feedback.textContent = "🔁 حاول مرة أخرى";
      feedback.classList.add("error");
    }
  });

  // Hover 
  button.addEventListener("mouseenter", () => {
    if (soundToggle.checked) {
      const animal = animals.find(a => a.name === button.textContent);
      if (animal && animal.sound) {
        const audio = new Audio(animal.sound);
        audio.play();
      }
    }
  });
});

// pause des buttons
function disableButtons() {
  choiceButtons.forEach(btn => btn.disabled = true);
}
