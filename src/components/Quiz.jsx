import { useEffect, useState } from "react";
import questionsData from "../data/questions";
import Result from "./Result";
import CategorySelect from "./CategorySelect";

const TIME_LIMIT = 10;

const Quiz = () => {
  const [category, setCategory] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState([]);

  // Categories
  const categories = [...new Set(questionsData.map(q => q.category))];

  // Timer
  useEffect(() => {
    if (showResult || category === null) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const startQuiz = (cat) => {
    const filtered = questionsData.filter(q => q.category === cat);
    setQuestions(filtered);
    setCategory(cat);
  };

  const handleNext = () => {
    setAnswers(prev => [
      ...prev,
      {
        question: questions[current].question,
        selected,
        correct: questions[current].answer,
        options: questions[current].options
      }
    ]);

    if (selected === questions[current].answer) {
      setScore(prev => prev + 1);
    }

    setSelected(null);
    setTimeLeft(TIME_LIMIT);

    if (current + 1 < questions.length) {
      setCurrent(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  if (!category) {
    return <CategorySelect categories={categories} onSelect={startQuiz} />;
  }

  if (showResult) {
    return <Result score={score} total={questions.length} answers={answers} />;
  }

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="quiz-box">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className={`timer ${timeLeft <= 3 ? "danger" : ""}`}>
        ⏱️ {timeLeft}s
      </div>

      <h3>{questions[current].question}</h3>

      {questions[current].options.map((opt, idx) => (
        <button
          key={idx}
          className={selected === idx ? "option selected" : "option"}
          onClick={() => setSelected(idx)}
        >
          {opt}
        </button>
      ))}

      <button
        className="next-btn"
        onClick={handleNext}
        disabled={selected === null}
      >
        Next
      </button>
    </div>
  );
};

export default Quiz;
