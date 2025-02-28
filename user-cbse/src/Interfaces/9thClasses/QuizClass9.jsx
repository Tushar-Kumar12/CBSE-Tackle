import { Card, Row, Col, Container, Spinner } from 'react-bootstrap';
import { BsChevronRight } from 'react-icons/bs'; // Import the chevron icon
import Maths from '../../../public/logos/maths.jpg'; // Ensure the path is correct
import science from '../../../public/logos/science.png'; // Ensure the path is correct
import socialScience from '../../../public/logos/socialScience.jpg'; // Ensure the path is correct
import english from '../../../public/logos/english.jpg'; // Ensure the path is correct
import hindi from '../../../public/logos/hindi.jpg'; // Ensure the path is correct
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function QuizClass9() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Delay function
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Reusable navigation function with delay
  const navigateToQuiz = async (path, subjectName) => {
    setLoading(true);
    await delay(2000); // 2 seconds delay
    navigate(path, { state: { className: '9', subject: subjectName } });
    setLoading(false);
  };

  const subjects = [
    { name: 'Math', image: Maths, path: '/interfaces/9class/quiz/math' },
    { name: 'Science', image: science, path: '/interfaces/9class/quiz/science' },
    { name: 'Social Science', image: socialScience, path: '/interfaces/9class/quiz/socialscience' },
    { name: 'English', image: english, path: '/interfaces/9class/quiz/english' },
    { name: 'Hindi', image: hindi, path: '/interfaces/9class/quiz/hindi' },
  ];

  return (
    <Container className="p-4">
      <div>/<a href="/interface/nav">class9</a>/<a href="/interface/class9">Quiz</a>/</div>
      <div style={{ border: '0px solid black', padding: '10px' }}>
        <Row>
          {subjects.map((subject, index) => (
            <Col key={index} md={6} sm={12} className="mb-4">
              <Card
                className="p-3"
                style={{ width: '100%', backgroundColor: 'lightcyan' }}
                onClick={() => navigateToQuiz(subject.path, subject.name)}
              >
                <Row className="align-items-center">
                  <Col xs={3}>
                    <Card.Img src={subject.image} className="img-fluid rounded" />
                  </Col>
                  <Col xs={7}>
                    <Card.Title>{subject.name}</Card.Title>
                  </Col>
                  <Col xs={1} className="d-flex justify-content-end">
                    <BsChevronRight size={24} />
                  </Col>
                </Row>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Show spinner when loading */}
        {loading && (
          <div style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}>
            <Spinner animation="border" variant="dark" />
          </div>
        )}
      </div>
    </Container>
  );
}

export default QuizClass9;
