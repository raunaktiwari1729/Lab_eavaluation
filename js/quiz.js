
const quizQuestions = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "Home Text Markup Language"
    ],
    correct: 0
  },
  {
    id: 2,
    question: "Which HTML tag is used for paragraphs?",
    options: ["<p>", "<h1>", "<div>", "<span>"],
    correct: 0
  },
  {
    id: 3,
    question: "Which CSS property changes text color?",
    options: ["background", "font-size", "color", "text-align"],
    correct: 2
  },
  {
    id: 4,
    question: "Inside which tag is JavaScript written?",
    options: ["<js>", "<script>", "<javascript>", "<code>"],
    correct: 1
  },
  {
    id: 5,
    question: "Which HTML tag is used to insert an image?",
    options: ["<img>", "<image>", "<pic>", "<src>"],
    correct: 0
  },
  {
    id: 6,
    question: "Which CSS property changes background color?",
    options: ["bgcolor", "background-color", "color", "background-style"],
    correct: 1
  },
  {
    id: 7,
    question: "How do you write comments in JavaScript?",
    options: ["<!-- -->", "//", "**", "##"],
    correct: 1
  },
  {
    id: 8,
    question: "Which HTML tag creates a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    correct: 0
  },
  {
    id: 9,
    question: "Which CSS property controls text size?",
    options: ["font-style", "font-size", "text-size", "size"],
    correct: 1
  },
  {
    id: 10,
    question: "Which keyword declares a variable in JavaScript?",
    options: ["int", "string", "var", "define"],
    correct: 2
  },
  {
    id: 11,
    question: "Which HTML tag creates a line break?",
    options: ["<lb>", "<break>", "<br>", "<hr>"],
    correct: 2
  },
  {
    id: 12,
    question: "Which operator is used for addition in JavaScript?",
    options: ["+", "-", "*", "/"],
    correct: 0
  },
  {
    id: 13,
    question: "Which CSS property adds space inside an element?",
    options: ["margin", "padding", "spacing", "border"],
    correct: 1
  },
  {
    id: 14,
    question: "Which method prints in browser console?",
    options: ["print()", "console.log()", "write()", "display()"],
    correct: 1
  },
  {
    id: 15,
    question: "Which HTML tag is used for the largest heading?",
    options: ["<h6>", "<head>", "<h1>", "<heading>"],
    correct: 2
  },
  {
    id: 16,
    question: "Which CSS property makes text bold?",
    options: ["font-weight", "bold", "text-style", "font-bold"],
    correct: 0
  },
  {
    id: 17,
    question: "Which JavaScript function shows an alert box?",
    options: ["popup()", "msg()", "alert()", "show()"],
    correct: 2
  },
  {
    id: 18,
    question: "Which HTML tags are used for lists?",
    options: ["<ul> and <li>", "<list>", "<ol>", "<dl>"],
    correct: 0
  },
  {
    id: 19,
    question: "Which CSS property centers text?",
    options: ["align", "center", "text-align", "font-align"],
    correct: 2
  },
  {
    id: 20,
    question: "Which statement is used for conditions in JavaScript?",
    options: ["loop", "if", "case", "select"],
    correct: 1
  }
];



// Initialize Quiz
function initializeQuiz() {
    if (quizState.isActive) return;

    if (!quizState.currentUser) {
        showNotification('Please login first to take the quiz', 'error');
        document.getElementById('login-tab').checked = true;
        return;
    }

    if (!confirm('Ready to start the quiz? You will have 5 minutes to complete 8 questions.')) {
        return;
    }

    quizState.isActive = true;
    quizState.currentQuestionIndex = 0;
    quizState.userAnswers = {};
    quizState.score = 0;
    quizState.timeRemaining = 300;

    quizState.selectedQuestions = getRandomQuestions(8);

    document.getElementById('quizStartScreen').style.display = 'none';
    document.getElementById('quizContent').style.display = 'block';
    document.getElementById('quizFooter').style.display = 'flex';

    renderQuestions();
    renderCurrentQuestion();
    updateProgressBar();
    startQuizTimer();

    showNotification('🚀 Quiz started! You have 5 minutes.', 'success');
}

// Get random questions
function getRandomQuestions(count) {
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// Render all questions
function renderQuestions() {
    const container = document.getElementById('quizContent');
    container.innerHTML = '';

    quizState.selectedQuestions.forEach((q, index) => {
        const qBox = document.createElement('div');
        qBox.className = 'question-box';
        qBox.id = `question-${index}`;
        qBox.style.display = index === 0 ? 'block' : 'none';

        qBox.innerHTML = `
            <h3 class="question">${q.question}</h3>
            <div class="options">
                ${q.options.map((option, optIndex) => `
                    <label class="option">
                        <input type="radio" name="q${index}" value="${optIndex}" 
                            ${quizState.userAnswers[index] === optIndex ? 'checked' : ''}
                            onchange="saveAnswer(${index}, ${optIndex})">
                        <span class="option-text">${option}</span>
                    </label>
                `).join('')}
            </div>
        `;
        container.appendChild(qBox);
    });

    document.getElementById('totalQ').textContent = quizState.selectedQuestions.length;
}

// Save answer
function saveAnswer(questionIndex, optionIndex) {
    quizState.userAnswers[questionIndex] = optionIndex;
}

// Render current question
function renderCurrentQuestion() {
    document.querySelectorAll('.question-box').forEach(box => box.style.display = 'none');
    const currentBox = document.getElementById(`question-${quizState.currentQuestionIndex}`);
    if (currentBox) currentBox.style.display = 'block';

    document.getElementById('currentQ').textContent = quizState.currentQuestionIndex + 1;
    updateProgressBar();

    document.getElementById('prevBtn').disabled = quizState.currentQuestionIndex === 0;
    document.getElementById('nextBtn').disabled = quizState.currentQuestionIndex === quizState.selectedQuestions.length - 1;
}

// Next question
function nextQuestion() {
    if (quizState.currentQuestionIndex < quizState.selectedQuestions.length - 1) {
        quizState.currentQuestionIndex++;
        renderCurrentQuestion();
    }
}

// Previous question
function previousQuestion() {
    if (quizState.currentQuestionIndex > 0) {
        quizState.currentQuestionIndex--;
        renderCurrentQuestion();
    }
}

// Update progress bar
function updateProgressBar() {
    const progress = ((quizState.currentQuestionIndex + 1) / quizState.selectedQuestions.length) * 100;
    document.getElementById('quizProgress').style.width = progress + '%';
}

// Quiz Timer
function startQuizTimer() {
    if (quizState.timerInterval) clearInterval(quizState.timerInterval);

    quizState.timerInterval = setInterval(() => {
        quizState.timeRemaining--;
        updateTimerDisplay();

        if (quizState.timeRemaining <= 0) {
            clearInterval(quizState.timerInterval);
            showNotification('Time is up! Submitting your quiz...', 'warning');
            setTimeout(submitQuiz, 1000);
        } else if (quizState.timeRemaining === 60) {
            showNotification('⚠️ 1 minute remaining!', 'warning');
        }
    }, 1000);
}

// Update timer display
function updateTimerDisplay() {
    const minutes = Math.floor(quizState.timeRemaining / 60);
    const seconds = quizState.timeRemaining % 60;
    const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('timerDisplay').textContent = display;
}

// Calculate quiz score
function calculateScore() {
    let score = 0;
    quizState.selectedQuestions.forEach((q, index) => {
        if (quizState.userAnswers[index] === q.correct) {
            score++;
        }
    });
    return score;
}

// Submit Quiz
function submitQuiz() {
    clearInterval(quizState.timerInterval);
    quizState.score = calculateScore();

    const result = {
        date: new Date().toLocaleDateString(),
        score: quizState.score,
        total: quizState.selectedQuestions.length,
        percentage: Math.round((quizState.score / quizState.selectedQuestions.length) * 100),
        timeSpent: 300 - quizState.timeRemaining
    };

    let results = JSON.parse(localStorage.getItem('quizResults') || '[]');
    results.push(result);
    localStorage.setItem('quizResults', JSON.stringify(results));

    showQuizResults(result);
    quizState.isActive = false;
}

// Show quiz results
function showQuizResults(result) {
    document.getElementById('finalScore').textContent = result.score;
    document.getElementById('finalTotal').textContent = result.total;
    document.getElementById('finalPercentage').textContent = result.percentage;

    const modal = document.getElementById('resultModal');
    modal.style.display = 'block';

    const message = result.percentage >= 70 
        ? `🎉 Excellent! You scored ${result.percentage}%` 
        : `Good effort! You scored ${result.percentage}%`;

    showNotification(message, result.percentage >= 70 ? 'success' : 'info');
}

// Return to home
function returnToHome() {
    document.getElementById('resultModal').style.display = 'none';
    quizState.isActive = false;
    clearInterval(quizState.timerInterval);

    document.getElementById('quizStartScreen').style.display = 'flex';
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('quizFooter').style.display = 'none';

    document.getElementById('home-tab').checked = true;
}
