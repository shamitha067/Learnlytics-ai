import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const subjectsData = [
  {
    id: 1,
    name: "Mathematics",
    color: "#4F46E5",
    questions: [
      {
        question: "2 + 2 = ?",
        options: ["3", "4", "5", "6"],
        correctIndex: 1,
      },
      {
        question: "5 × 3 = ?",
        options: ["10", "15", "20", "8"],
        correctIndex: 1,
      },
      {
        question: "Square root of 16?",
        options: ["2", "3", "4", "5"],
        correctIndex: 2,
      },
      {
        question: "10 - 4 = ?",
        options: ["4", "5", "6", "7"],
        correctIndex: 2,
      },
      {
        question: "3² = ?",
        options: ["6", "9", "12", "3"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 2,
    name: "Science",
    color: "#059669",
    questions: [
      {
        question: "Water boils at what temperature (°C)?",
        options: ["50", "75", "100", "150"],
        correctIndex: 2,
      },
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        correctIndex: 1,
      },
      {
        question: "The process of plants making food is called?",
        options: ["Respiration", "Photosynthesis", "Digestion", "Evaporation"],
        correctIndex: 1,
      },
      {
        question: "Which gas do we breathe in mainly?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"],
        correctIndex: 1,
      },
      {
        question: "Human heart has how many chambers?",
        options: ["2", "3", "4", "5"],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 3,
    name: "History",
    color: "#D97706",
    questions: [
      {
        question: "Who is known as the Father of the Nation (India)?",
        options: [
          "Jawaharlal Nehru",
          "Mahatma Gandhi",
          "Subhas Chandra Bose",
          "B. R. Ambedkar",
        ],
        correctIndex: 1,
      },
      {
        question: "The Great Wall is in which country?",
        options: ["India", "China", "Japan", "France"],
        correctIndex: 1,
      },
      {
        question: "The first World War began in?",
        options: ["1904", "1914", "1920", "1939"],
        correctIndex: 1,
      },
      {
        question: "Taj Mahal was built by?",
        options: ["Akbar", "Shah Jahan", "Aurangzeb", "Babar"],
        correctIndex: 1,
      },
      {
        question: "The Indus Valley Civilization is famous for?",
        options: [
          "Planned cities",
          "Space research",
          "Oil drilling",
          "Nuclear power",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 4,
    name: "English",
    color: "#DC2626",
    questions: [
      {
        question: "Choose the correct plural of 'child':",
        options: ["childs", "childes", "children", "childrens"],
        correctIndex: 2,
      },
      {
        question: "Fill in the blank: She ___ to school every day.",
        options: ["go", "goes", "gone", "going"],
        correctIndex: 1,
      },
      {
        question: "Synonym of 'happy' is:",
        options: ["sad", "angry", "joyful", "tired"],
        correctIndex: 2,
      },
      {
        question: "Opposite of 'hot' is:",
        options: ["cold", "warm", "boiling", "heat"],
        correctIndex: 0,
      },
      {
        question: "Choose the correctly spelled word:",
        options: ["Definately", "Definitely", "Definatly", "Definetely"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 5,
    name: "Computer Science",
    color: "#7C3AED",
    questions: [
      {
        question: "CPU stands for:",
        options: [
          "Central Processing Unit",
          "Central Program Unit",
          "Computer Personal Unit",
          "Control Processing Unit",
        ],
        correctIndex: 0,
      },
      {
        question: "Which of these is an input device?",
        options: ["Monitor", "Printer", "Keyboard", "Speaker"],
        correctIndex: 2,
      },
      {
        question: "HTML is used for:",
        options: [
          "Designing hardware",
          "Structuring web pages",
          "Operating systems",
          "Compiling code",
        ],
        correctIndex: 1,
      },
      {
        question: "Which language is mostly used for Android apps?",
        options: ["Java", "HTML", "SQL", "PHP"],
        correctIndex: 0,
      },
      {
        question: "RAM is:",
        options: [
          "Permanent memory",
          "Temporary memory",
          "Input device",
          "Output device",
        ],
        correctIndex: 1,
      },
    ],
  },
];

function calculateALSFeedback(progress, currentUser) {
  const userData = progress[currentUser] || {};
  const subjects = Object.keys(userData);

  if (!subjects.length) {
    return {
      overallScore: null,
      consistencyLabel: "No data yet",
      message: "Start taking quizzes to see your ALS score and consistency.",
    };
  }

  const subjectAverages = subjects
    .map((subjectName) => {
      const attempts = userData[subjectName]?.attempts || [];
      if (!attempts.length) return null;
      const avg =
        attempts.reduce(
          (sum, a) => sum + (a.score / a.total) * 100,
          0
        ) / attempts.length;
      return avg;
    })
    .filter((v) => v !== null);

  if (!subjectAverages.length) {
    return {
      overallScore: null,
      consistencyLabel: "No data yet",
      message: "Complete at least one quiz to view your learning analytics.",
    };
  }

  const overallScore =
    subjectAverages.reduce((sum, v) => sum + v, 0) / subjectAverages.length;

  const mean = overallScore;
  const variance =
    subjectAverages.reduce((sum, v) => sum + (v - mean) ** 2, 0) /
    subjectAverages.length;
  const stdDev = Math.sqrt(variance);

  let consistencyLabel;
  let message;

  if (overallScore >= 80 && stdDev <= 10) {
    consistencyLabel = "Highly Consistent";
    message =
      "You are working very consistently and scoring high. Keep up this strong learning habit!";
  } else if (overallScore >= 60) {
    consistencyLabel = "Moderately Consistent";
    message =
      "You are doing well, but there is room to be a bit more regular. Try to practice a little every day.";
  } else {
    consistencyLabel = "Needs More Consistency";
    message =
      "Your scores are low or vary a lot. Try revising regularly and attempting quizzes again to build steady progress.";
  }

  return {
    overallScore: overallScore.toFixed(1),
    consistencyLabel,
    message,
  };
}

export default function Subjects() {
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const currentUser = localStorage.getItem("currentUser");

  const rawProgress =
    typeof window !== "undefined"
      ? localStorage.getItem("alsProgress") || "{}"
      : "{}";
  const progress = useMemo(() => {
    try {
      return JSON.parse(rawProgress);
    } catch {
      return {};
    }
  }, [rawProgress]);

  const alsSummary = useMemo(
    () => calculateALSFeedback(progress, currentUser),
    [progress, currentUser]
  );

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  const handleBack = () => {
    navigate("/dashboard");
  };

  const handleSelectSubject = (subject) => {
    setSelectedSubject(subject);
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setAnswers([]);
    setShowResults(false);
  };

  const handleOptionClick = (index) => {
    setSelectedOptionIndex(index);
  };

  const handleNextQuestion = () => {
    if (selectedOptionIndex === null || !selectedSubject) return;

    const currentQuestion =
      selectedSubject.questions[currentQuestionIndex];
    const isCorrect = selectedOptionIndex === currentQuestion.correctIndex;

    const newAnswers = [
      ...answers,
      {
        question: currentQuestion.question,
        selectedIndex: selectedOptionIndex,
        correctIndex: currentQuestion.correctIndex,
        isCorrect,
      },
    ];

    setAnswers(newAnswers);
    setSelectedOptionIndex(null);

    const isLastQuestion =
      currentQuestionIndex === selectedSubject.questions.length - 1;

    if (isLastQuestion) {
      const score = newAnswers.filter((a) => a.isCorrect).length;
      const total = selectedSubject.questions.length;

      const stored = localStorage.getItem("alsProgress");
      const parsed = stored ? JSON.parse(stored) : {};
      if (!parsed[currentUser]) parsed[currentUser] = {};
      if (!parsed[currentUser][selectedSubject.name]) {
        parsed[currentUser][selectedSubject.name] = { attempts: [] };
      }
      parsed[currentUser][selectedSubject.name].attempts.push({
        score,
        total,
        timestamp: Date.now(),
      });
      localStorage.setItem("alsProgress", JSON.stringify(parsed));

      setShowResults(true);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const currentQuestion =
    selectedSubject?.questions[currentQuestionIndex];

  const totalCorrect = answers.filter((a) => a.isCorrect).length;
  const totalQuestions = selectedSubject?.questions.length || 0;
  const currentScorePercent =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={handleBack} style={styles.backButton}>
          ← Back to Dashboard
        </button>
        <h2 style={styles.welcome}>Welcome, {currentUser}!</h2>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      <h1 style={styles.title}>
        {selectedSubject ? selectedSubject.name : "Choose a Subject"}
      </h1>

      {!selectedSubject ? (
        <div style={styles.subjectsGrid}>
          {subjectsData.map((subject) => (
            <div
              key={subject.id}
              style={{
                ...styles.subjectCard,
                borderLeft: `6px solid ${subject.color}`,
              }}
              onClick={() => handleSelectSubject(subject)}
            >
              <h3 style={styles.subjectName}>{subject.name}</h3>
              <p style={styles.quizCount}>
                {subject.questions.length} Quiz Questions
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.quizSection}>
          <button
            onClick={() => setSelectedSubject(null)}
            style={styles.backToSubjects}
          >
            ← All Subjects
          </button>

          {!showResults && currentQuestion && (
            <div style={styles.quizCardLarge}>
              <div style={styles.quizProgress}>
                Question {currentQuestionIndex + 1} of{" "}
                {selectedSubject.questions.length}
              </div>
              <h3 style={styles.quizTitle}>{currentQuestion.question}</h3>
              <div style={styles.optionsList}>
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(index)}
                    style={{
                      ...styles.optionButton,
                      borderColor:
                        selectedOptionIndex === index
                          ? selectedSubject.color
                          : "#e5e7eb",
                      backgroundColor:
                        selectedOptionIndex === index
                          ? `${selectedSubject.color}15`
                          : "#fff",
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <button
                onClick={handleNextQuestion}
                style={{
                  ...styles.startButton,
                  backgroundColor: selectedSubject.color,
                  marginTop: "20px",
                  opacity: selectedOptionIndex === null ? 0.6 : 1,
                  cursor:
                    selectedOptionIndex === null ? "not-allowed" : "pointer",
                }}
                disabled={selectedOptionIndex === null}
              >
                {currentQuestionIndex === selectedSubject.questions.length - 1
                  ? "Finish Quiz"
                  : "Next Question"}
              </button>
            </div>
          )}

          {showResults && (
            <div style={styles.resultsSection}>
              <div style={styles.scoreCard}>
                <h3 style={styles.quizTitle}>Your Score</h3>
                <p style={styles.scoreText}>
                  {totalCorrect} / {totalQuestions} correct (
                  {currentScorePercent}%)
                </p>
              </div>

              <div style={styles.answersList}>
                {answers.map((a, idx) => (
                  <div
                    key={idx}
                    style={{
                      ...styles.answerItem,
                      borderLeft: a.isCorrect
                        ? "4px solid #10B981"
                        : "4px solid #EF4444",
                    }}
                  >
                    <p style={styles.answerQuestion}>
                      Q{idx + 1}. {a.question}
                    </p>
                    <p style={styles.answerDetail}>
                      Your answer:{" "}
                      <strong>
                        {
                          selectedSubject.questions[idx].options[
                            a.selectedIndex
                          ]
                        }
                      </strong>
                    </p>
                    {!a.isCorrect && (
                      <p style={styles.answerDetail}>
                        Correct answer:{" "}
                        <strong>
                          {
                            selectedSubject.questions[idx].options[
                              a.correctIndex
                            ]
                          }
                        </strong>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div style={styles.analyticsSection}>
        <h2 style={styles.analyticsTitle}>ALS Score & Feedback</h2>
        <div style={styles.analyticsCard}>
          {alsSummary.overallScore ? (
            <>
              <p style={styles.analyticsScore}>
                Overall ALS Score:{" "}
                <span style={styles.analyticsScoreValue}>
                  {alsSummary.overallScore}%
                </span>
              </p>
              <p style={styles.analyticsLabel}>
                Consistency:{" "}
                <span style={styles.analyticsConsistency}>
                  {alsSummary.consistencyLabel}
                </span>
              </p>
              <p style={styles.analyticsMessage}>{alsSummary.message}</p>
            </>
          ) : (
            <p style={styles.analyticsMessage}>{alsSummary.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e5e7eb 0%, #f9fafb 100%)",
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    backgroundColor: "#fff",
    padding: "15px 25px",
    borderRadius: "16px",
    boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
  },
  welcome: {
    margin: 0,
    color: "#1f2937",
    fontSize: "1.2rem",
    fontWeight: 600,
  },
  backButton: {
    padding: "8px 16px",
    borderRadius: "999px",
    border: "none",
    backgroundColor: "#e5e7eb",
    color: "#374151",
    cursor: "pointer",
    fontWeight: "500",
  },
  logoutButton: {
    padding: "8px 20px",
    borderRadius: "999px",
    border: "none",
    backgroundColor: "#ef4444",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "500",
  },
  title: {
    textAlign: "center",
    color: "#111827",
    marginBottom: "30px",
    fontSize: "2rem",
    fontWeight: 700,
  },
  subjectsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
    maxWidth: "1000px",
    margin: "0 auto 30px auto",
  },
  subjectCard: {
    backgroundColor: "#fff",
    padding: "24px",
    borderRadius: "16px",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    boxShadow: "0 8px 20px rgba(15,23,42,0.08)",
  },
  subjectName: {
    margin: "0 0 10px 0",
    color: "#111827",
    fontSize: "1.3rem",
    fontWeight: 600,
  },
  quizCount: {
    margin: 0,
    color: "#6b7280",
    fontSize: "0.95rem",
  },
  quizSection: {
    maxWidth: "800px",
    margin: "0 auto 30px auto",
  },
  backToSubjects: {
    padding: "8px 16px",
    borderRadius: "999px",
    border: "none",
    backgroundColor: "#e5e7eb",
    color: "#374151",
    cursor: "pointer",
    fontWeight: "500",
    marginBottom: "20px",
  },
  quizCardLarge: {
    backgroundColor: "#fff",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
  },
  quizProgress: {
    color: "#6b7280",
    fontSize: "0.9rem",
    marginBottom: "8px",
  },
  quizTitle: {
    margin: "0 0 16px 0",
    color: "#111827",
    fontSize: "1.2rem",
    fontWeight: 600,
  },
  optionsList: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "10px",
  },
  optionButton: {
    padding: "10px 16px",
    borderRadius: "999px",
    border: "2px solid #e5e7eb",
    backgroundColor: "#fff",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "0.95rem",
    transition: "all 0.2s",
  },
  startButton: {
    padding: "10px 24px",
    borderRadius: "999px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
    transition: "opacity 0.2s",
  },
  resultsSection: {
    marginTop: "20px",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: "16px",
  },
  scoreCard: {
    backgroundColor: "#EEF2FF",
    padding: "16px 20px",
    borderRadius: "12px",
  },
  scoreText: {
    margin: 0,
    color: "#111827",
    fontWeight: 600,
  },
  answersList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  answerItem: {
    backgroundColor: "#fff",
    padding: "12px 16px",
    borderRadius: "12px",
    boxShadow: "0 6px 16px rgba(15,23,42,0.05)",
  },
  answerQuestion: {
    margin: "0 0 6px 0",
    fontWeight: 500,
    color: "#111827",
  },
  answerDetail: {
    margin: 0,
    fontSize: "0.9rem",
    color: "#4b5563",
  },
  analyticsSection: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  analyticsTitle: {
    fontSize: "1.4rem",
    fontWeight: 600,
    color: "#111827",
    marginBottom: "10px",
  },
  analyticsCard: {
    background:
      "linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))",
    borderRadius: "16px",
    padding: "20px 24px",
    boxShadow: "0 10px 24px rgba(15,23,42,0.08)",
  },
  analyticsScore: {
    margin: "0 0 4px 0",
    fontSize: "1rem",
    color: "#1f2937",
  },
  analyticsScoreValue: {
    fontWeight: 700,
    color: "#1D4ED8",
  },
  analyticsLabel: {
    margin: "0 0 8px 0",
    fontSize: "0.95rem",
    color: "#374151",
  },
  analyticsConsistency: {
    fontWeight: 600,
    color: "#7C3AED",
  },
  analyticsMessage: {
    margin: 0,
    fontSize: "0.95rem",
    color: "#4b5563",
  },
};