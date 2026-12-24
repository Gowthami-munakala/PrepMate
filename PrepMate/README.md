# PrepMate – Smart Competitive Exam Preparation Platform

PrepMate is a beginner-friendly, responsive web application built with **HTML5**, **CSS3**, and **vanilla JavaScript** to help students prepare for government competitive exams, banking exams (SBI PO, IBPS PO), SSC examinations, and aptitude-based recruitment tests.

## Features

- **Home Dashboard** with quick subject jump, subject overview cards, daily learning goals, and progress summary.
- **Four Core Subjects:**
  - Quantitative Aptitude (10 topics)
  - Logical Reasoning (10 topics)
  - Verbal Ability (8 topics)
  - General Awareness (7 categories including dated Current Affairs)
- **Interactive Multiple-Choice Quiz System** with 4 options, instant Correct/Incorrect feedback, explanations, live score counter, final accuracy screen, and Restart Quiz option.
- **Progress Tracker (Local Storage)** showing total quizzes attempted, questions answered, correct/incorrect counts, subject-wise performance bars, recent quiz history, and a Reset Progress button.
- **Interactive Study Planner (Local Storage)** to set daily goals, add study tasks by subject, mark tasks completed, track completion percentage, and delete tasks.
- **Responsive Blue-and-White Design** that works cleanly on both desktop and mobile screens.

## Technologies Used

- **HTML5** – Semantic page structure
- **CSS3** – Variables, Flexbox, Grid, responsive media queries
- **JavaScript (ES6)** – Navigation, quizzes, scoring, DOM updates, Local Storage
- **Git & GitHub** – Version control and project hosting (ready for GitHub Pages)

No backend server, framework, or paid API is required.

## Folder Structure

```text
PrepMate/
├── index.html
├── style.css
├── script.js
├── pages/
│   ├── aptitude.html
│   ├── reasoning.html
│   ├── verbal.html
│   └── general-awareness.html
├── assets/
│   └── images/
├── README.md
└── LICENSE
```

## How to Run Locally

1. Clone or download this repository.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox).
   - *Tip:* For the best experience with browser Local Storage across pages, you can also open the folder with **VS Code Live Server** or run:
     ```bash
     python -m http.server 8000
     ```
     and visit `http://localhost:8000`.

## How to Add More Questions or Current Affairs

Open `script.js` and locate the `quizData` object. Add a new object inside the relevant subject array (`aptitude`, `reasoning`, `verbal`, or `"general-awareness"`):

```js
{
  topic: "Current Affairs",
  date: "24 Dec 2026", // Optional: shown as a date badge when included
  question: "Your question text here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correctIndex: 0, // 0 = A, 1 = B, 2 = C, 3 = D
  explanation: "Short explanation shown after submitting."
}
```

## Future Enhancements

- Timed mock tests
- Difficulty levels (Easy, Medium, Hard)
- Randomized question order
- Question bookmarks
- User registration and backend database integration
- Leaderboards and detailed performance analytics

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
