/* =====================================================
   PrepMate - Phase 3 JavaScript (Subject Navigation)
   ===================================================== */

// 1. Highlight the active link in the navigation bar
function highlightActiveNav() {
  // Get just the current filename (e.g., "index.html" or "aptitude.html")
  const pathParts = window.location.pathname.split("/");
  const currentFile = pathParts[pathParts.length - 1] || "index.html";

  const navLinks = document.querySelectorAll(".nav-list a");

  navLinks.forEach(function (link) {
    const href = link.getAttribute("href");

    // Highlight the "Home" anchor link when viewing index.html
    if (currentFile === "index.html" && href === "#home") {
      link.classList.add("active");
      return;
    }

    // Ignore other in-page anchor links that start with "#"
    if (!href || href.startsWith("#")) {
      return;
    }

    const linkParts = href.split("/");
    const linkFile = linkParts[linkParts.length - 1];

    if (linkFile === currentFile) {
      link.classList.add("active");
    }
  });
}

// 2. Quick Jump dropdown on the Home page
function setupSubjectJump() {
  const selectMenu = document.getElementById("subject-jump");
  const goButton = document.getElementById("go-subject-btn");

  // Only run this code on pages that have the dropdown
  if (!selectMenu || !goButton) {
    return;
  }

  goButton.addEventListener("click", function () {
    const targetPage = selectMenu.value;

    if (targetPage === "") {
      alert("Please choose a subject from the dropdown list first.");
      return;
    }

    // Navigate the browser to the selected subject page
    window.location.href = targetPage;
  });
}

// 3. Topic selection buttons on each Subject page
function setupTopicSelection() {
  const topicButtons = document.querySelectorAll(".topic-btn");
  const previewTitle = document.getElementById("selected-topic-title");
  const previewDesc = document.getElementById("selected-topic-desc");

  // Only run this code on subject pages that have topic buttons
  if (topicButtons.length === 0 || !previewTitle || !previewDesc) {
    return;
  }

  topicButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      // Remove the "selected" style from every button first
      topicButtons.forEach(function (btn) {
        btn.classList.remove("selected");
      });

      // Mark the clicked button as selected
      button.classList.add("selected");

      // Read data attributes from the clicked button and update the preview box
      const topicName = button.dataset.topic;
      const topicTip = button.dataset.tip;

      previewTitle.textContent = "Selected Topic: " + topicName;
      previewDesc.textContent = topicTip;
    });
  });
}

// 4. Sample Quiz Questions Database (Phase 4)
// Add more questions anytime by copying one object inside the subject array.
const quizData = {
  aptitude: [
    {
      topic: "Percentages",
      question: "What is 25% of 240?",
      options: ["50", "60", "65", "72"],
      correctIndex: 1,
      explanation: "25% equals 1/4. Dividing 240 by 4 gives 60."
    },
    {
      topic: "Profit and Loss",
      question: "A book bought for Rs. 400 is sold for Rs. 460. What is the profit percentage?",
      options: ["12%", "15%", "18%", "20%"],
      correctIndex: 1,
      explanation: "Profit = 460 - 400 = Rs. 60. Profit % = (60 / 400) × 100 = 15%."
    },
    {
      topic: "Time, Speed and Distance",
      question: "A car travels 180 km in 3 hours. What is its average speed?",
      options: ["50 km/h", "55 km/h", "60 km/h", "65 km/h"],
      correctIndex: 2,
      explanation: "Speed = Distance ÷ Time = 180 ÷ 3 = 60 km/h."
    },
    {
      topic: "Average",
      question: "What is the average of 10, 20, 30, 40, and 50?",
      options: ["25", "30", "35", "40"],
      correctIndex: 1,
      explanation: "Sum = 10 + 20 + 30 + 40 + 50 = 150. Average = 150 ÷ 5 = 30."
    }
  ],
  reasoning: [
    {
      topic: "Number Series",
      question: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
      options: ["38", "40", "42", "44"],
      correctIndex: 2,
      explanation: "The differences increase by 2 each time: +4, +6, +8, +10, so the next difference is +12 (30 + 12 = 42)."
    },
    {
      topic: "Coding and Decoding",
      question: "If CAT is coded as DBU, how is DOG coded?",
      options: ["EPH", "EPI", "FPH", "EOG"],
      correctIndex: 0,
      explanation: "Each letter shifts forward by +1 in the alphabet: D→E, O→P, G→H, giving EPH."
    },
    {
      topic: "Direction Sense",
      question: "Ravi faces North. He turns right, walks 10 m, and turns right again. Which direction is he facing now?",
      options: ["East", "West", "North", "South"],
      correctIndex: 3,
      explanation: "Turning right from North leads to East. Turning right again from East leads to South."
    },
    {
      topic: "Classification",
      question: "Which of the following is the odd one out?",
      options: ["Apple", "Mango", "Carrot", "Banana"],
      correctIndex: 2,
      explanation: "Carrot is a vegetable, while Apple, Mango, and Banana are fruits."
    }
  ],
  verbal: [
    {
      topic: "Synonyms and Antonyms",
      question: "Choose the synonym of the word 'ABUNDANT'.",
      options: ["Scarce", "Plentiful", "Tiny", "Rare"],
      correctIndex: 1,
      explanation: "'Abundant' means existing in large quantities, which matches 'Plentiful'."
    },
    {
      topic: "Error Detection",
      question: "Identify the grammatically correct sentence.",
      options: [
        "She go to office daily.",
        "She goes to office daily.",
        "She going to office daily.",
        "She gone to office daily."
      ],
      correctIndex: 1,
      explanation: "With a singular third-person subject ('She') in the simple present tense, use 'goes'."
    },
    {
      topic: "Fill in the Blanks",
      question: "He worked hard, _____ he passed the exam with flying colours.",
      options: ["although", "but", "therefore", "unless"],
      correctIndex: 2,
      explanation: "'Therefore' correctly shows a cause-and-effect relationship between working hard and passing."
    },
    {
      topic: "Synonyms and Antonyms",
      question: "Choose the antonym of the word 'OPTIMISTIC'.",
      options: ["Hopeful", "Cheerful", "Pessimistic", "Confident"],
      correctIndex: 2,
      explanation: "'Optimistic' means expecting good outcomes; its opposite is 'Pessimistic'."
    }
  ],
  "general-awareness": [
    {
      topic: "Indian Polity",
      question: "Which Article of the Indian Constitution did Dr. B. R. Ambedkar call the 'Heart and Soul of the Constitution'?",
      options: ["Article 14", "Article 19", "Article 21", "Article 32"],
      correctIndex: 3,
      explanation: "Article 32 guarantees the Right to Constitutional Remedies, letting citizens approach the Supreme Court."
    },
    {
      topic: "Indian Economy",
      question: "Which institution is the central bank of India?",
      options: ["SBI", "RBI", "NABARD", "SEBI"],
      correctIndex: 1,
      explanation: "The Reserve Bank of India (RBI) is India's central bank and regulates monetary policy."
    },
    {
      topic: "Indian Geography",
      question: "Which is the longest river flowing within India?",
      options: ["Yamuna", "Ganga", "Godavari", "Krishna"],
      correctIndex: 1,
      explanation: "The Ganga is the longest river flowing in India (about 2,525 km)."
    },
    {
      topic: "Current Affairs",
      date: "24 Dec 2026",
      question: "National Consumer Rights Day is observed in India every year on which date?",
      options: ["24 October", "14 November", "24 December", "10 December"],
      correctIndex: 2,
      explanation: "India observes National Consumer Rights Day on 24 December each year to mark the enactment of the Consumer Protection Act, 1986."
    }
  ]
};

// 5. Interactive Multiple-Choice Quiz Logic (Phase 4)
function setupQuiz() {
  const quizSection = document.getElementById("quiz-section");

  // Stop safely on pages that do not have a quiz section (like index.html)
  if (!quizSection) {
    return;
  }

  const subjectKey = quizSection.dataset.subject;
  const questions = quizData[subjectKey];

  if (!questions || questions.length === 0) {
    return;
  }

  // Get references to quiz elements
  const quizBoxEl = document.getElementById("quiz-box");
  const counterEl = document.getElementById("question-counter");
  const liveScoreEl = document.getElementById("live-score");
  const topicEl = document.getElementById("question-topic");
  const dateEl = document.getElementById("question-date");
  const questionTextEl = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const feedbackEl = document.getElementById("quiz-feedback");
  const submitBtn = document.getElementById("submit-answer-btn");
  const nextBtn = document.getElementById("next-question-btn");
  const restartBtn = document.getElementById("restart-quiz-btn");

  // Get references to Final Results elements (Phase 5)
  const resultsBoxEl = document.getElementById("quiz-results");
  const resultsMessageEl = document.getElementById("results-message");
  const resultTotalEl = document.getElementById("result-total");
  const resultCorrectEl = document.getElementById("result-correct");
  const resultIncorrectEl = document.getElementById("result-incorrect");
  const resultPercentEl = document.getElementById("result-percent");
  const resultBarEl = document.getElementById("result-bar");
  const retakeBtn = document.getElementById("retake-quiz-btn");

  let currentIndex = 0;
  let score = 0;
  let wrongCount = 0;

  // Update the live score badge in the quiz header
  function updateLiveScore() {
    liveScoreEl.textContent = "Score: " + score + " / " + questions.length;
  }

  // Render the current question and its 4 options
  function renderQuestion() {
    const current = questions[currentIndex];

    quizBoxEl.classList.remove("hidden");
    resultsBoxEl.classList.add("hidden");

    counterEl.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
    updateLiveScore();
    topicEl.textContent = current.topic;

    // Show the date badge only for dated questions (e.g., Current Affairs)
    if (current.date) {
      dateEl.textContent = "Date: " + current.date;
      dateEl.classList.remove("hidden");
    } else {
      dateEl.textContent = "";
      dateEl.classList.add("hidden");
    }

    questionTextEl.textContent = current.question;
    optionsContainer.innerHTML = "";

    // Build 4 radio-button options using a loop
    current.options.forEach(function (optionText, index) {
      const label = document.createElement("label");
      label.className = "option-label";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "quiz-option";
      radio.value = String(index);

      const textSpan = document.createElement("span");
      textSpan.textContent = optionText;

      label.appendChild(radio);
      label.appendChild(textSpan);
      optionsContainer.appendChild(label);
    });

    // Reset feedback and buttons
    feedbackEl.className = "quiz-feedback hidden";
    feedbackEl.textContent = "";
    submitBtn.disabled = false;
    submitBtn.classList.remove("hidden");
    nextBtn.classList.add("hidden");
    nextBtn.textContent = "Next Question";
  }

    // Show the final quiz results screen (Phase 5 + Phase 6 Local Storage save)
  function showResults() {
    const total = questions.length;
    const accuracy = Math.round((score / total) * 100);

    // Save this quiz attempt to Local Storage
    recordQuizResult(subjectKey, total, score, wrongCount);

    quizBoxEl.classList.add("hidden");
    resultsBoxEl.classList.remove("hidden");

    resultTotalEl.textContent = String(total);
    resultCorrectEl.textContent = String(score);
    resultIncorrectEl.textContent = String(wrongCount);
    resultPercentEl.textContent = accuracy + "%";
    resultBarEl.style.width = accuracy + "%";

    if (accuracy >= 75) {
      resultsMessageEl.textContent = "Great job! You have a strong grasp of this subject. Progress saved!";
    } else if (accuracy >= 50) {
      resultsMessageEl.textContent = "Good effort! Review the explanations and try again. Progress saved!";
    } else {
      resultsMessageEl.textContent = "Keep practising! Every mistake helps you learn faster. Progress saved!";
    }
  }

  // Reset quiz counters and start over from Question 1
  function restartQuiz() {
    currentIndex = 0;
    score = 0;
    wrongCount = 0;
    renderQuestion();
  }

  // Check the selected answer when Submit is clicked
  submitBtn.addEventListener("click", function () {
    const selectedRadio = document.querySelector('input[name="quiz-option"]:checked');

    if (!selectedRadio) {
      alert("Please select an answer option before submitting.");
      return;
    }

    const chosenIndex = Number(selectedRadio.value);
    const current = questions[currentIndex];
    const allRadios = optionsContainer.querySelectorAll('input[name="quiz-option"]');
    const allLabels = optionsContainer.querySelectorAll(".option-label");

    // Lock options so the user cannot change their choice after submitting
    allRadios.forEach(function (radio) {
      radio.disabled = true;
    });
    submitBtn.disabled = true;

    // Always highlight the correct option in green
    allLabels[current.correctIndex].classList.add("correct");

    if (chosenIndex === current.correctIndex) {
      score++;
      feedbackEl.className = "quiz-feedback correct";
      feedbackEl.textContent = "Correct! " + current.explanation;
    } else {
      wrongCount++;
      allLabels[chosenIndex].classList.add("incorrect");
      feedbackEl.className = "quiz-feedback incorrect";
      feedbackEl.textContent = "Incorrect. " + current.explanation;
    }

    // Update the live score right away
    updateLiveScore();

    // Show Next Question (or View Final Results on the last question)
    if (currentIndex < questions.length - 1) {
      nextBtn.textContent = "Next Question";
    } else {
      nextBtn.textContent = "View Final Results";
    }
    nextBtn.classList.remove("hidden");
  });

  // Move to the next question or show the final results panel
  nextBtn.addEventListener("click", function () {
    if (currentIndex < questions.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      showResults();
    }
  });

  // Wire up both Restart Quiz buttons (in quiz box and in results box)
  restartBtn.addEventListener("click", restartQuiz);
  retakeBtn.addEventListener("click", restartQuiz);

  // Load the first question right away
  renderQuestion();
}

// 6. Save & Load User Progress with Local Storage (Phase 6)
const PROGRESS_STORAGE_KEY = "prepmate_progress_v1";

const subjectLabels = {
  aptitude: "Quantitative Aptitude",
  reasoning: "Logical Reasoning",
  verbal: "Verbal Ability",
  "general-awareness": "General Awareness"
};

function getDefaultProgress() {
  return {
    totalQuizzes: 0,
    totalQuestions: 0,
    totalCorrect: 0,
    totalIncorrect: 0,
    subjects: {
      aptitude: { attempts: 0, questions: 0, correct: 0 },
      reasoning: { attempts: 0, questions: 0, correct: 0 },
      verbal: { attempts: 0, questions: 0, correct: 0 },
      "general-awareness": { attempts: 0, questions: 0, correct: 0 }
    },
    history: []
  };
}

function loadProgress() {
  try {
    const savedText = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!savedText) {
      return getDefaultProgress();
    }
    const parsed = JSON.parse(savedText);
    const defaults = getDefaultProgress();

    // Ensure expected fields always exist even if old/partial data was stored
    if (!parsed || typeof parsed !== "object") {
      return defaults;
    }

    return {
      totalQuizzes: Number(parsed.totalQuizzes) || 0,
      totalQuestions: Number(parsed.totalQuestions) || 0,
      totalCorrect: Number(parsed.totalCorrect) || 0,
      totalIncorrect: Number(parsed.totalIncorrect) || 0,
      subjects: Object.assign(defaults.subjects, parsed.subjects),
      history: Array.isArray(parsed.history) ? parsed.history : []
    };
  } catch (error) {
    return getDefaultProgress();
  }
}

function saveProgress(progress) {
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
}

function recordQuizResult(subjectKey, total, correct, incorrect) {
  if (total <= 0) {
    return;
  }

  const progress = loadProgress();

  progress.totalQuizzes += 1;
  progress.totalQuestions += total;
  progress.totalCorrect += correct;
  progress.totalIncorrect += incorrect;

  if (progress.subjects[subjectKey]) {
    progress.subjects[subjectKey].attempts += 1;
    progress.subjects[subjectKey].questions += total;
    progress.subjects[subjectKey].correct += correct;
  }

  const accuracy = Math.round((correct / total) * 100);
  const newRecord = {
    subject: subjectLabels[subjectKey] || subjectKey,
    correct: correct,
    total: total,
    accuracy: accuracy,
    date: new Date().toLocaleDateString()
  };

  // Put the newest quiz attempt at the top and keep the latest 10 records
  progress.history.unshift(newRecord);
  progress.history = progress.history.slice(0, 10);

  saveProgress(progress);
}

// Render progress stats, subject bars, and recent history on index.html
function renderProgressDashboard() {
  const quizzesEl = document.getElementById("progress-quizzes");
  const questionsEl = document.getElementById("progress-questions");
  const correctEl = document.getElementById("progress-correct");
  const incorrectEl = document.getElementById("progress-incorrect");
  const subjectListEl = document.getElementById("subject-progress-list");
  const historyListEl = document.getElementById("history-list");

  // Stop safely on pages without the dashboard elements
  if (!quizzesEl || !subjectListEl || !historyListEl) {
    return;
  }

  const progress = loadProgress();

  quizzesEl.textContent = String(progress.totalQuizzes);
  questionsEl.textContent = String(progress.totalQuestions);
  correctEl.textContent = String(progress.totalCorrect);
  incorrectEl.textContent = String(progress.totalIncorrect);

  // Render subject-wise performance bars
  subjectListEl.innerHTML = "";
  Object.keys(subjectLabels).forEach(function (key) {
    const stats = progress.subjects[key] || { attempts: 0, questions: 0, correct: 0 };
    const percent = stats.questions > 0
      ? Math.round((stats.correct / stats.questions) * 100)
      : 0;

    const item = document.createElement("div");
    item.className = "subject-bar-item";

    const labelRow = document.createElement("div");
    labelRow.className = "subject-bar-label";

    const nameSpan = document.createElement("span");
    nameSpan.textContent = subjectLabels[key];

    const scoreSpan = document.createElement("span");
    scoreSpan.textContent = percent + "% (" + stats.correct + "/" + stats.questions + ")";

    const track = document.createElement("div");
    track.className = "progress-track";

    const fill = document.createElement("div");
    fill.className = "progress-fill";
    fill.style.width = percent + "%";

    labelRow.appendChild(nameSpan);
    labelRow.appendChild(scoreSpan);
    track.appendChild(fill);
    item.appendChild(labelRow);
    item.appendChild(track);
    subjectListEl.appendChild(item);
  });

  // Render recent quiz history
  historyListEl.innerHTML = "";
  if (progress.history.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-note";
    emptyItem.textContent = "No quizzes completed yet. Finish any subject quiz to see your history here!";
    historyListEl.appendChild(emptyItem);
    return;
  }

  progress.history.forEach(function (entry) {
    const li = document.createElement("li");
    li.className = "history-item";

    const left = document.createElement("span");
    left.className = "history-subject";
    left.textContent = entry.subject;

    const right = document.createElement("span");
    right.className = "history-meta";
    right.textContent = entry.correct + "/" + entry.total + " (" + entry.accuracy + "%) • " + entry.date;

    li.appendChild(left);
    li.appendChild(right);
    historyListEl.appendChild(li);
  });
}

function setupResetProgress() {
  const resetBtn = document.getElementById("reset-progress-btn");
  if (!resetBtn) {
    return;
  }

  resetBtn.addEventListener("click", function () {
    const confirmed = confirm("Are you sure you want to clear all saved quiz progress?");
    if (!confirmed) {
      return;
    }

    localStorage.removeItem(PROGRESS_STORAGE_KEY);
    renderProgressDashboard();
  });
}

// 7. Interactive Study Planner with Local Storage (Phase 7)
const PLANNER_STORAGE_KEY = "prepmate_planner_v1";

function getDefaultPlanner() {
  return {
    goal: "Complete 1 quiz and revise 5 new vocabulary words.",
    tasks: [
      { id: 1, text: "Solve 10 Quantitative Aptitude questions", subject: "Quantitative Aptitude", done: false },
      { id: 2, text: "Practise 10 Logical Reasoning puzzles", subject: "Logical Reasoning", done: false },
      { id: 3, text: "Learn 5 new English vocabulary words", subject: "Verbal Ability", done: false },
      { id: 4, text: "Read today's Current Affairs updates", subject: "General Awareness", done: false }
    ]
  };
}

function loadPlanner() {
  try {
    const savedText = localStorage.getItem(PLANNER_STORAGE_KEY);
    if (!savedText) {
      return getDefaultPlanner();
    }
    const parsed = JSON.parse(savedText);
    const defaults = getDefaultPlanner();

    if (!parsed || typeof parsed !== "object") {
      return defaults;
    }

    return {
      goal: typeof parsed.goal === "string" && parsed.goal.trim() !== "" ? parsed.goal : defaults.goal,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : defaults.tasks
    };
  } catch (error) {
    return getDefaultPlanner();
  }
}

function savePlanner(planner) {
  localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(planner));
}

function setupStudyPlanner() {
  const goalDisplayEl = document.getElementById("current-daily-goal");
  const goalForm = document.getElementById("goal-form");
  const goalInput = document.getElementById("goal-input");
  const taskForm = document.getElementById("task-form");
  const taskInput = document.getElementById("task-input");
  const taskSubject = document.getElementById("task-subject");
  const taskListEl = document.getElementById("task-list");
  const countEl = document.getElementById("planner-count");
  const barEl = document.getElementById("planner-bar");

  // Stop safely on subject pages that do not contain the study planner
  if (!goalDisplayEl || !taskForm || !taskListEl) {
    return;
  }

  let planner = loadPlanner();

  function renderPlanner() {
    goalDisplayEl.textContent = planner.goal;

    const total = planner.tasks.length;
    const completed = planner.tasks.filter(function (task) {
      return task.done;
    }).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    countEl.textContent = completed + " of " + total + " tasks completed (" + percent + "%)";
    barEl.style.width = percent + "%";

    taskListEl.innerHTML = "";

    if (total === 0) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "empty-note";
      emptyLi.textContent = "No study tasks yet. Add your first task above!";
      taskListEl.appendChild(emptyLi);
      return;
    }

    planner.tasks.forEach(function (task) {
      const li = document.createElement("li");
      li.className = task.done ? "task-item completed" : "task-item";

      // Left side: checkbox + task text
      const label = document.createElement("label");
      label.className = "task-left";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.addEventListener("change", function () {
        task.done = checkbox.checked;
        savePlanner(planner);
        renderPlanner();
      });

      const textSpan = document.createElement("span");
      textSpan.className = "task-text";
      textSpan.textContent = task.text;

      label.appendChild(checkbox);
      label.appendChild(textSpan);

      // Right side: subject badge + delete button
      const rightDiv = document.createElement("div");
      rightDiv.className = "task-right";

      const badge = document.createElement("span");
      badge.className = "badge-topic";
      badge.textContent = task.subject;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn-delete";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", function () {
        planner.tasks = planner.tasks.filter(function (item) {
          return item.id !== task.id;
        });
        savePlanner(planner);
        renderPlanner();
      });

      rightDiv.appendChild(badge);
      rightDiv.appendChild(deleteBtn);

      li.appendChild(label);
      li.appendChild(rightDiv);
      taskListEl.appendChild(li);
    });
  }

  // Update daily learning goal
  goalForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const newGoal = goalInput.value.trim();

    if (newGoal === "") {
      alert("Please type a daily goal before saving.");
      return;
    }

    planner.goal = newGoal;
    goalInput.value = "";
    savePlanner(planner);
    renderPlanner();
  });

  // Add a new study task
  taskForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = taskInput.value.trim();

    if (text === "") {
      alert("Please enter a study task.");
      return;
    }

    planner.tasks.push({
      id: Date.now(),
      text: text,
      subject: taskSubject.value,
      done: false
    });

    taskInput.value = "";
    savePlanner(planner);
    renderPlanner();
  });

  renderPlanner();
}

// Run all features (Phases 3–7) when the page loads
highlightActiveNav();
setupSubjectJump();
setupTopicSelection();
setupQuiz();
renderProgressDashboard();
setupResetProgress();
setupStudyPlanner();
