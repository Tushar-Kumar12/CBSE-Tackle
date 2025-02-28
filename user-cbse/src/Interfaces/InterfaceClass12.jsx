import { Card, Row, Col, Container, Spinner } from 'react-bootstrap';
import { BsChevronRight } from 'react-icons/bs'; // Import the chevron icon
import PracticeSet from '../../public/Q&A2.png'; // Ensure the path is correct
import ImpQuestion from '../../public/imp.png'; // Ensure the path is correct
import Quiz from '../../public/Quiz.png'; // Ensure the path is correct
import Winner from '../../public/winners.jpg'; // Ensure the path is correct
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function InterfaceClass12() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false);

  // Delay function
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Navigation function with delay
  const class12Practice = async () => {
    setLoading(true);
    await delay(2000);
    navigate('/class9/practiceset');
    setLoading(false);
  };

  const class12Imp = async () => {
    setLoading(true);
    await delay(2000);
    navigate('/class9/impQA');
    setLoading(false);
  };

  const subject12Compitition = async () => {
    setLoading(true);
    await delay(2000);
    navigate('/class9/practiceset');
    setLoading(false);
  };

  const class12Qizzes = async () => {
    setLoading(true);
    await delay(2000);
    navigate('/class12/quiz');
    setLoading(false);
  };

  return (
    <Container className="p-4">
      <div>/<a href="/interface/nav">class12</a>/</div>
      <div style={{border: '0px solid black', padding: '10px' }}>
        <Row>
          {/* First Card */}
          <Col md={6} sm={12} className="mb-4">
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={class12Practice}>
              <Row className="align-items-center">
                <Col xs={4}>
                  <Card.Img src={PracticeSet} className="img-fluid rounded" />
                </Col>
                <Col xs={7}>
                  <Card.Title>Practice Set</Card.Title>
                </Col>
                <Col xs={1} className="d-flex justify-content-end">
                  <BsChevronRight size={24} />
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Second Card */}
          <Col md={6} sm={12} className="mb-4">
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={class12Imp}>
              <Row className="align-items-center">
                <Col xs={4}>
                  <Card.Img src={ImpQuestion} className="img-fluid rounded" />
                </Col>
                <Col xs={7}>
                  <Card.Title>Important Question And Answers</Card.Title>
                </Col>
                <Col xs={1} className="d-flex justify-content-end">
                  <BsChevronRight size={24} />
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>

        <Row>
          {/* Third Card */}
          <Col md={6} sm={12} className="mb-4">
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={class12Qizzes}>
              <Row className="align-items-center">
                <Col xs={4}>
                  <Card.Img src={Quiz} className="img-fluid rounded" />
                </Col>
                <Col xs={7}>
                  <Card.Title>Quizzes</Card.Title>
                </Col>
                <Col xs={1} className="d-flex justify-content-end">
                  <BsChevronRight size={24} />
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Fourth Card */}
          <Col md={6} sm={12} className="mb-4">
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={subject12Compitition}>
              <Row className="align-items-center">
                <Col xs={4}>
                  <Card.Img src={Winner} className="img-fluid rounded" />
                </Col>
                <Col xs={7}>
                  <Card.Title>Competitions</Card.Title>
                </Col>
                <Col xs={1} className="d-flex justify-content-end">
                  <BsChevronRight size={24} />
                </Col>
              </Row>
            </Card>
          </Col>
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

export default InterfaceClass12;
