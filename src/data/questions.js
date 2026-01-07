const questions = [
  /* ================= HTML ================= */
  {
    category: "HTML",
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark Language",
      "None of these"
    ],
    answer: 0
  },
  {
    category: "HTML",
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: 1
  },
  {
    category: "HTML",
    question: "Which tag is used for inserting an image?",
    options: ["<img>", "<image>", "<pic>", "<src>"],
    answer: 0
  },
  {
    category: "HTML",
    question: "Which attribute specifies an image source?",
    options: ["href", "alt", "src", "link"],
    answer: 2
  },

  /* ================= CSS ================= */
  {
    category: "CSS",
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: 1
  },
  {
    category: "CSS",
    question: "Which property changes text color?",
    options: ["font-color", "text-color", "color", "background"],
    answer: 2
  },
  {
    category: "CSS",
    question: "Which unit is relative to screen size?",
    options: ["px", "em", "%", "vw"],
    answer: 3
  },
  {
    category: "CSS",
    question: "Which CSS property controls layout using Flexbox?",
    options: ["display", "position", "float", "align"],
    answer: 0
  },

  /* ================= JavaScript ================= */
  {
    category: "JavaScript",
    question: "Which language runs in the browser?",
    options: ["Python", "Java", "C", "JavaScript"],
    answer: 3
  },
  {
    category: "JavaScript",
    question: "Which keyword declares a variable?",
    options: ["var", "let", "const", "All of these"],
    answer: 3
  },
  {
    category: "JavaScript",
    question: "What does `===` mean?",
    options: [
      "Assignment",
      "Equal value",
      "Equal value & type",
      "Not equal"
    ],
    answer: 2
  },
  {
    category: "JavaScript",
    question: "Which method converts JSON to object?",
    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.convert()",
      "JSON.object()"
    ],
    answer: 0
  },

  /* ================= React ================= */
  {
    category: "React",
    question: "Which hook is used for state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: 1
  },
  {
    category: "React",
    question: "React is mainly used for?",
    options: [
      "Database",
      "Server-side logic",
      "User Interface",
      "Styling"
    ],
    answer: 2
  },
  {
    category: "React",
    question: "Which hook runs side effects?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    answer: 1
  },
  {
    category: "React",
    question: "JSX stands for?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JSON XML",
      "JavaScript Extension"
    ],
    answer: 0
  }
];

export default questions;
