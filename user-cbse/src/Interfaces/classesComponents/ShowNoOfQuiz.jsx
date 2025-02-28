import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Row, Col, Container, Spinner } from "react-bootstrap";
import { BsChevronRight } from "react-icons/bs";
import QuizIcon from "../../../public/Quiz.png"; // Ensure this path is correct
import axios from "axios";

function ShowNoOfQuiz() {
  const location = useLocation();
  const navigate = useNavigate();
  const { className, subject } = location.state || {}; // Route se class & subject fetch

  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!className || !subject) return;

    axios
      .get("http://localhost:3002/show/quizzes", {
        params: { class: className, subject: subject },
      })
      .then((res) => {
        setQuizzes(res.data.quizzes);
      })
      .catch((err) => {
        console.error("Error fetching quizzes:", err);
        alert("Something went wrong while fetching quizzes.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [className, subject]);

  const handleQuizNavigation = (quiz) => {
    const route = `/interfaces/${className}class/quiz/${subject.toLowerCase()}`;
    
    navigate(`/class/quiz/${quiz.id}`, { 
        state: { 
            quiz, 
            time: quiz.time, 
            route, 
            className,  // ✅ Class bhi bhej raha hai
            subject     // ✅ Subject bhi bhej raha hai
        } 
    });
};


  return (
    <Container className="p-4">
      <h2>{className} Class - {subject} Quizzes</h2>
      <div>
        /<a href="/interface/nav">Class {className}</a>/{" "}
        <a href="/interface/class9">Quizzes</a>/{" "}
        <a href={`/class${className}/quiz`}>{subject} Quizzes</a>/
      </div>

      <div style={{ padding: "10px" }}>
        {loading ? (
          <div className="d-flex justify-content-center mt-4">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : quizzes.length === 0 ? (
          <p>No quizzes available at the moment.</p>
        ) : (
          <Row>
            {quizzes.map((quiz, i) => (
              <Col md={6} sm={12} className="mb-4" key={quiz.id}>
                <Card
                  className="p-3"
                  style={{ backgroundColor: "lightcyan", cursor: "pointer" }}
                  onClick={() => handleQuizNavigation(quiz)}
                >
                  <Row className="align-items-center">
                    <Col xs={4}>
                      <Card.Img
                        src={QuizIcon}
                        className="img-fluid rounded"
                        alt={`Quiz Icon for ${quiz.subject}`}
                      />
                    </Col>
                    <Col xs={7}>
                      <Card.Title>{quiz.subject} Quiz {i + 1}</Card.Title>
                      <p style={{ fontSize: "14px", color: "gray" }}>
                        Time: {quiz.time || "Not Specified"}
                      </p>
                    </Col>
                    <Col xs={1} className="d-flex justify-content-end">
                      <BsChevronRight size={24} />
                    </Col>
                  </Row>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </Container>
  );
}

export default ShowNoOfQuiz;
