import { useEffect } from "react";

const Result = ({ score, total, answers }) => {
  useEffect(() => {
    const bestScore = localStorage.getItem("bestScore");
    localStorage.setItem("latestScore", score);

    if (!bestScore || score > bestScore) {
      localStorage.setItem("bestScore", score);
    }
  }, [score]);

  return (
    <div className="result-box">
      <h2>🎉 Quiz Completed</h2>
      <h1>{score} / {total}</h1>

      <h3>📋 Answer Review</h3>

      {answers.map((item, index) => (
        <div key={index} style={{ textAlign: "left", marginBottom: "15px" }}>
          <p><strong>Q:</strong> {item.question}</p>
          <p style={{ color: item.selected === item.correct ? "#22c55e" : "#ef4444" }}>
            Your Answer: {item.options[item.selected]}
          </p>
          <p style={{ color: "#22c55e" }}>
            Correct Answer: {item.options[item.correct]}
          </p>
        </div>
      ))}

      <button onClick={() => window.location.reload()} className="restart-quiz-btn">
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;
