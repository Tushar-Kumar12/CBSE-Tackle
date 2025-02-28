import { useState, useEffect } from "react";
import { Button, Card, Container, Row, Col, ProgressBar } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaClock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ShowQuizes() {
  const navigate = useNavigate();
  const location = useLocation();
  const { quiz, time, route } = location.state; // Get route from state

  const questionsWithIds = quiz.questions.map((q, index) => ({
    ...q,
    id: q.id || `question-${index + 1}`,
  }));

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [savedAnswers, setSavedAnswers] = useState({});
  const [showAnswers, setShowAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [remainingTime, setRemainingTime] = useState(null);
  const [, setCorrectAnswersCount] = useState(0);
  const [, setTotalQuestions] = useState(0);

  useEffect(() => {
    if (time) {
      const matchMinutes = time.match(/(\d+)\s*minute/);
      const matchHours = time.match(/(\d+)\s*hour/);

      if (matchMinutes && parseInt(matchMinutes[1], 10) > 0) {
        setRemainingTime(parseInt(matchMinutes[1], 10) * 60);
      } else if (matchHours) {
        setRemainingTime(parseInt(matchHours[1], 10) * 3600);
      }
    }

    toast.info(
      <>
        <ul>
          <h5><strong>Instructions:</strong></h5>
          <li>Select an option.</li>
          <li>Save your answer.</li>
          <li>View the solution after saving.</li>
        </ul>
      </>,
      {
        position: "top-center",
        autoClose: 10000,
      }
    );
  }, [time]);

  useEffect(() => {
    if (remainingTime > 0 && !submitted) {
      const timer = setInterval(() => {
        setRemainingTime((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (remainingTime === 0) {
      handleSubmit(true); // Auto-submit when timer = 0
    }
  }, [remainingTime, submitted]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleOptionSelect = (questionId, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSave = (questionId) => {
    const selectedOption = selectedAnswers[questionId];

    if (selectedOption) {
      const isCorrect =
        selectedOption ===
        questionsWithIds.find((q) => q.id === questionId).correctAnswer;

      setSavedAnswers((prev) => ({
        ...prev,
        [questionId]: { saved: true, isCorrect },
      }));

      toast.success("Answer saved successfully!", { autoClose: 2000 });
    } else {
      toast.error("Please select an option before saving!", { autoClose: 2000 });
    }
  };

  const handleShowAnswer = (questionId) => {
    if (savedAnswers[questionId]?.saved) {
      setShowAnswers((prev) => ({
        ...prev,
        [questionId]: !prev[questionId],
      }));
    } else {
      toast.warning("Save your answer before viewing the solution.", {
        autoClose: 2000,
      });
    }
  };

  const handleSubmit = (autoSubmit = false) => {
    if (!autoSubmit) {
      const allSaved = questionsWithIds.every((q) => savedAnswers[q.id]?.saved);
      if (!allSaved) {
        toast.error("Please save all your answers before submitting!", {
          autoClose: 3000,
        });
        return;
      }
    }
  
    setTotalQuestions(questionsWithIds.length);
  
    let correctCount = 0;
    questionsWithIds.forEach((q) => {
      const selectedOption = savedAnswers[q.id]?.saved ? selectedAnswers[q.id] : null;
      if (selectedOption === q.correctAnswer) {
        correctCount++;
      }
    });
  
    setCorrectAnswersCount(correctCount);
    const score = Math.round((correctCount / questionsWithIds.length) * 100);
  
    let scoreColor = "red";
    if (score >= 75) {
      scoreColor = "green";
    } else if (score >= 33) {
      scoreColor = "orange";
    }
  
    toast.success(
      <>
        <ul>
          <h5 style={{ fontSize: "24px", fontWeight: "bold", color: scoreColor }}>
            Quiz Submitted Successfully!
          </h5>
          <div style={{ fontSize: "20px", marginBottom: "10px" }}>
            <strong>Score:</strong> {score}%
          </div>
          <ProgressBar
            now={score}
            label={`${score}%`}
            variant={scoreColor === "green" ? "success" : scoreColor === "orange" ? "warning" : "danger"}
            style={{ height: "20px", borderRadius: "10px" }}
          />
          <div style={{ fontSize: "16px", marginTop: "10px", color: "#555" }}>
            <strong>Correct Answers: </strong>{correctCount}/{questionsWithIds.length}
          </div>
        </ul>
      </>,
      {
        autoClose: 5000,
        position: "top-center",
        onClose: () => {
          if (route) {
            navigate(route, {
              state: {
                className: location.state.className, // ✅ Passing className from state
                subject: location.state.subject      // ✅ Passing subject from state
              }
            });
          }
        },
      }
    );
  
    setSubmitted(true);
  };
    return (
    <Container className="mt-5">
      <ToastContainer />

      {/* Quiz Title with Number and Subject */}
      <h3 className="text-center text-secondary">
        Quiz {quiz.id} - {quiz.subject}
      </h3>
      <h2 className="text-center">{quiz.name}</h2>

      {/* Timer Box */}
      {remainingTime !== null && remainingTime > 0 && (
        <div
        className="timer-bar"
        style={{
          position: "fixed",
          top: "10px",
          right: "20px",
          backgroundColor: "#f8d7da",
          padding: "10px 20px",
          borderRadius: "8px",
          fontWeight: "bold",
          fontSize: "18px",
          color: "#721c24",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
        }}
      >
        <FaClock style={{ marginRight: "8px" }} />
        Time Left: {formatTime(remainingTime)}
      </div>
      )}

      <Row>
        {questionsWithIds.map((q, index) => (
          <Col md={4} key={q.id} className="mb-4">
            <Card className="p-3">
              <Card.Body>
                <Card.Title>{index + 1}. {q.question}</Card.Title>
                {q.options.map((option, idx) => (
                  <div key={idx} className="mb-2">
                    <Button
                      variant={savedAnswers[q.id]?.saved && selectedAnswers[q.id] === option
                        ? savedAnswers[q.id].isCorrect
                          ? "success"
                          : "danger"
                        : selectedAnswers[q.id] === option
                        ? "success"
                        : "outline-primary"
                      }
                      onClick={() => handleOptionSelect(q.id, option)}
                      disabled={savedAnswers[q.id]?.saved || submitted}
                      style={{ width: "100%" }}
                    >
                      {option}
                    </Button>
                  </div>
                ))}
                <Button
                  variant="info"
                  className="mt-2"
                  onClick={() => handleSave(q.id)}
                  disabled={savedAnswers[q.id]?.saved || submitted}
                  style={{ width: "100%" }}
                >
                  {savedAnswers[q.id]?.saved ? "Saved" : "Save Answer"}
                </Button>
                <Button
                  variant="warning"
                  className="mt-2"
                  onClick={() => handleShowAnswer(q.id)}
                  disabled={!savedAnswers[q.id]?.saved || submitted}
                  style={{ width: "100%" }}
                >
                  {showAnswers[q.id] ? "Hide Solution" : "Show Solution"}
                </Button>
                {showAnswers[q.id] && (
                  <div className="mt-3">
                    <div dangerouslySetInnerHTML={{ __html: q.solution }} />
                    <p>
                      <strong>Correct Answer:</strong> {q.correctAnswer}
                    </p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {!submitted &&
        <Button variant="primary" onClick={() => handleSubmit()} className="mt-4" block>
          Submit
        </Button>
     }
    </Container>
  );
}

export default ShowQuizes;
