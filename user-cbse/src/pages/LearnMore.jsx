import { Container, Row, Col, Card, Button, Accordion } from 'react-bootstrap';
import QuestionAndAnswer from '../../public/Q&A.jpg'
import Quiz from '../../public/Quiz.png'
import ImpQuestions from '../../public/ImpQuestions.jpg'
function LearnMore() {
  return (
    <Container fluid className="p-4" style={{ backgroundColor: 'transparent' }}>
      {/* About Section */}
      <Row className="mb-5">
        <Col>
          <h2 className="text-center">About CBSE Tackle</h2>
          <p className="text-center">
            CBSE Tackle is your one-stop solution for CBSE students from Class IX to XII. Our mission is to provide accessible, high-quality resources that make learning easy and enjoyable.
          </p>
        </Col>
      </Row>

      {/* Features and Benefits Section */}
      <Row className="mb-5">
        <Col>
          <h3 className="text-center mb-4">Features and Benefits</h3>
          <Row>
            <Col md={4}>
              <Card className="text-center" style={{ backgroundColor: 'lightcyan' }}>
                <Card.Img src= { QuestionAndAnswer }></Card.Img>
                <Card.Body>
                  <Card.Title>Questions with Answers</Card.Title>
                  <Card.Text>
                    Here question papers are available with solutions as well as are available without solutions.   
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="text-center" style={{ backgroundColor: 'lightcyan' }}>
              <Card.Img src= { Quiz }></Card.Img>
                <Card.Body>
                  <Card.Title>Interactive Quizzes</Card.Title>
                  <Card.Text>
                    These papers will helpful for every CBSE Students to Tackle the final Examination.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="text-center" style={{ backgroundColor: 'lightcyan' }}>
              <Card.Img src= { ImpQuestions }></Card.Img>
                <Card.Body>
                  <Card.Title>Important Questions</Card.Title>
                  <Card.Text>
                    Get tips and guidance from experienced teachers to improve your academic performance.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* How it Works Section */}
      <Row className="mb-5">
        <Col>
          <h3 className="text-center mb-4">How it Works</h3>
          <p>
            Getting started with CBSE Tackle is simple! Just sign up, select your class, and start exploring our resources. You’ll find notes, practice tests, and other valuable materials to help you excel.
          </p>
          <div className="text-center">
            <Button variant="primary" size="lg" href='/login' >Get Started</Button>
          </div>
        </Col>
      </Row>

      {/* Testimonials Section */}
      <Row className="mb-5">
        <Col>
          <h3 className="text-center mb-4">Testimonials</h3>
          <Accordion>
            <Accordion.Item eventKey="0">
              <Accordion.Header>Student A</Accordion.Header>
              <Accordion.Body>
                CBSE Tackle has been a game-changer for my studies. The resources are top-notch, and the quizzes really helped boost my confidence.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>Student B</Accordion.Header>
              <Accordion.Body>
                The expert tips and guidance have made a huge difference in my understanding of difficult concepts. Highly recommend CBSE Tackle!
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Col>
      </Row>

      {/* FAQs Section */}
      <Row className="mb-5">
        <Col>
          <h3 className="text-center mb-4">Frequently Asked Questions</h3>
          <Accordion>
            <Accordion.Item eventKey="0">
              <Accordion.Header>What classes does CBSE Tackle cover?</Accordion.Header>
              <Accordion.Body>
                We cover CBSE Classes IX, X, XI, and XII, providing resources tailored to each curriculum.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>Is CBSE Tackle free to use?</Accordion.Header>
              <Accordion.Body>
                Yes, CBSE Tackle is free to use for all students. Our mission is to provide accessible learning resources for everyone.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Col>
      </Row>
    </Container>
  );
}

export default LearnMore;
