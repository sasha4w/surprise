const questions = [
  {
    type: "pokemon",
    question: "Which Pokémon is my favorite?",
    gifSrc: "", // Add your GIF source here
    options: [
      { imgSrc: "./gobou.png", correct: true }, // Add Pokémon image source
      { imgSrc: "./pikachu.png", correct: false }, // Add Pokémon image source
      { imgSrc: "./tadmorv.png", correct: false }, // Add Pokémon image source
    ],
    correctIndex: 0,
  },
  {
    type: "mcq",
    question: "For 25th, what was my order at the restaurant?",
    gifSrc: "", // Add your GIF source here
    options: [
      { text: "Pasta Bolognaise", emoji: "🍝", correct: false },
      { text: "Mushroom Pasta", emoji: "🍄", correct: false },
      { text: "Carbonara Pasta", emoji: "🥓", correct: true },
    ],
  },
  {
    type: "mcq",
    question: "사샤는 바보야?",
    gifSrc: "", // Add your GIF source here
    options: [
      { text: "네", emoji: "✅", correct: true },
      { text: "응", emoji: "👍", correct: true },
      { text: "맞아", emoji: "💯", correct: true },
      { text: "그럼!", emoji: "😄", correct: true },
    ],
    allCorrect: true,
  },
  {
    type: "fill",
    question: "Translate the following sentence to French:",
    subtitle: "다빈 귀여워",
    gifSrc: "", // Add your GIF source here
    answer: "dabin est mignonne",
    hint: "You can do it!",
  },
];

let currentQuestion = 0;
let selectedAnswer = null;

function startQuiz() {
  document.getElementById("introScreen").classList.add("hidden");
  document.getElementById("questionScreen").classList.remove("hidden");
  showQuestion();
  createHearts();
}

function showQuestion() {
  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  document.getElementById("progressFill").style.width = progress + "%";
  document.getElementById("questionNumber").textContent =
    `Question ${currentQuestion + 1}/${questions.length}`;
  document.getElementById("questionText").textContent = question.question;
  document.getElementById("nextBtn").classList.add("hidden");
  selectedAnswer = null;

  const contentDiv = document.getElementById("questionContent");

  if (question.type === "pokemon") {
    contentDiv.innerHTML = `
            ${question.gifSrc ? `<img src="${question.gifSrc}" alt="Question GIF" class="question-gif">` : ""}
            <div class="pokemon-options" id="pokemonOptions"></div>
        `;
    const pokemonDiv = document.getElementById("pokemonOptions");

    question.options.forEach((option, index) => {
      const optionEl = document.createElement("div");
      optionEl.className = "pokemon-option";
      optionEl.innerHTML = `<img src="${option.imgSrc}" alt="Pokemon ${index + 1}">`;
      optionEl.onclick = () => selectPokemon(index);
      pokemonDiv.appendChild(optionEl);
    });
  } else if (question.type === "mcq") {
    contentDiv.innerHTML = `
            ${question.gifSrc ? `<img src="${question.gifSrc}" alt="Question GIF" class="question-gif">` : ""}
            <div class="options" id="options"></div>
        `;
    const optionsDiv = document.getElementById("options");

    question.options.forEach((option, index) => {
      const optionEl = document.createElement("div");
      optionEl.className = "option";
      optionEl.innerHTML = `
                <div class="option-emoji">${option.emoji}</div>
                <div class="option-text">${option.text}</div>
            `;
      optionEl.onclick = () => selectOption(index);
      optionsDiv.appendChild(optionEl);
    });
  } else if (question.type === "fill") {
    contentDiv.innerHTML = `
            ${question.subtitle ? `<div class="question-text" style="font-size: 1.6rem; color: var(--primary); margin-bottom: 20px;">${question.subtitle}</div>` : ""}
            ${question.gifSrc ? `<img src="${question.gifSrc}" alt="Question GIF" class="question-gif">` : ""}
            <div class="fill-blank-container">
                <div class="fill-blank-text">
                    ${question.hint ? question.hint : "Your answer:"}
                </div>
                <input type="text" class="fill-blank-input" id="fillInput" placeholder="Type your answer...">
            </div>
        `;

    const input = document.getElementById("fillInput");
    input.addEventListener("input", (e) => {
      selectedAnswer = e.target.value.trim();
      if (selectedAnswer.length > 0) {
        document.getElementById("nextBtn").classList.remove("hidden");
      } else {
        document.getElementById("nextBtn").classList.add("hidden");
      }
    });
    input.focus();
  }
}

function selectPokemon(index) {
  selectedAnswer = index;
  const options = document.querySelectorAll(".pokemon-option");
  options.forEach((opt, i) => {
    opt.classList.toggle("selected", i === index);
  });
  document.getElementById("nextBtn").classList.remove("hidden");
}

function selectOption(index) {
  selectedAnswer = index;
  const options = document.querySelectorAll(".option");
  options.forEach((opt, i) => {
    opt.classList.toggle("selected", i === index);
  });
  document.getElementById("nextBtn").classList.remove("hidden");
}

function checkAnswer() {
  const question = questions[currentQuestion];
  let isCorrect = false;

  if (question.type === "pokemon") {
    isCorrect = selectedAnswer === question.correctIndex;
  } else if (question.type === "mcq") {
    if (question.allCorrect) {
      // All answers are correct
      isCorrect = true;
    } else {
      isCorrect = question.options[selectedAnswer].correct;
    }
  } else if (question.type === "fill") {
    // Transform first letter to lowercase to handle auto-capitalization on mobile
    let userAnswer = selectedAnswer.trim();
    if (userAnswer.length > 0) {
      userAnswer = userAnswer.charAt(0).toLowerCase() + userAnswer.slice(1);
    }
    userAnswer = userAnswer.toLowerCase();
    const correctAnswer = question.answer.toLowerCase().trim();
    isCorrect = userAnswer === correctAnswer;
  }

  if (isCorrect) {
    nextQuestion();
  } else {
    showError();
  }
}

function showError() {
  document.getElementById("questionScreen").classList.add("hidden");
  document.getElementById("errorScreen").classList.remove("hidden");
}

function retryQuestion() {
  document.getElementById("errorScreen").classList.add("hidden");
  document.getElementById("questionScreen").classList.remove("hidden");
  selectedAnswer = null;
  showQuestion();
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showFinalScreen();
  }
}

function showFinalScreen() {
  document.getElementById("questionScreen").classList.add("hidden");
  document.getElementById("finalScreen").classList.remove("hidden");
  createMoreHearts();
}

function createHearts() {
  const hearts = ["💕", "💖", "💗", "💝", "💘", "❤️"];
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "hearts-decoration";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }, 800);
}

function createMoreHearts() {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const hearts = ["💕", "💖", "💗", "💝", "💘", "❤️"];
      const heart = document.createElement("div");
      heart.className = "hearts-decoration";
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = Math.random() * 100 + "%";
      heart.style.animationDuration = Math.random() * 2 + 2 + "s";
      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 4000);
    }, i * 100);
  }
}
