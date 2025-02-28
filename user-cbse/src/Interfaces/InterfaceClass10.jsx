import { Card, Row, Col, Container, Spinner } from 'react-bootstrap';
import { BsChevronRight } from 'react-icons/bs'; // Import the chevron icon
import PracticeSet from '../../public/Q&A2.png'; // Ensure the path is correct
import ImpQuestion from '../../public/imp.png'; // Ensure the path is correct
import Quiz from '../../public/Quiz.png'; // Ensure the path is correct
import Winner from '../../public/winners.jpg'; // Ensure the path is correct
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function InterfaceClass10() {
  const navigate = useNavigate();

  // State to handle loading
  const [loading, setLoading] = useState(false);

  // Delay function
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Navigation functions with delay
  const class10Practice = async () => {
    setLoading(true);
    await delay(2000); // 2 seconds delay
    navigate('/class10/practiceset');
    setLoading(false);
  };

  const class10Imp = async () => {
    setLoading(true);
    await delay(2000); // 2 seconds delay
    navigate('/class10/impQA');
    setLoading(false);
  };

  const class10Qizzes = async () => {
    setLoading(true);
    await delay(2000); // 2 seconds delay
    navigate('/class10/quiz');
    setLoading(false);
  };

  const subject10Compitition = async () => {
    setLoading(true);
    await delay(2000); // 2 seconds delay
    navigate('/class10/practiceset');
    setLoading(false);
  };

  return (
    <Container className="p-4">
      <div>/<a href="/interface/nav">class10</a>/</div>
      <div style={{border: '0px solid black', padding: '10px' }}>
        <Row>
          {/* First Card */}
          <Col md={6} sm={12} className="mb-4">
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={class10Practice}>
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
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={class10Imp}>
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
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={class10Qizzes}>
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
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={subject10Compitition}>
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

export default InterfaceClass10;
