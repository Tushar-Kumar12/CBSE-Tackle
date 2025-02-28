import { Card, Row, Col, Container, Spinner } from 'react-bootstrap';
import { BsChevronRight } from 'react-icons/bs'; // Import the chevron icon
import class9 from '../public/class9.jpg'; // Ensure the path is correct
import class10 from '../public/class10.png'; // Ensure the path is correct
import class11 from '../public/class11.png'; // Ensure the path is correct
import class12 from '../public/class12.png'; // Ensure the path is correct
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Interface() {
  const navigate = useNavigate();

  // State to handle loading
  const [loading, setLoading] = useState(false);

  // Delay function
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleNavigation = async (classPath) => {
    setLoading(true); // Start the spinner
    await delay(2000); // Wait for 2 seconds
    navigate(classPath); // Navigate after the delay
    setLoading(false); // Stop the spinner
  };

  return (
    <Container className="p-4">
      <div>
        <Row>
          {/* First Card */}
          <Col md={6} sm={12} className="mb-4">
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={() => handleNavigation('/interface/class9')}>
              <Row className="align-items-center">
                <Col xs={4}>
                  <Card.Img src={class9} className="img-fluid rounded" />
                </Col>
                <Col xs={7}>
                  <Card.Title>Class 9th</Card.Title>
                </Col>
                <Col xs={1} className="d-flex justify-content-end">
                  <BsChevronRight size={24} />
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Second Card */}
          <Col md={6} sm={12} className="mb-4">
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={() => handleNavigation('/interface/class10')}>
              <Row className="align-items-center">
                <Col xs={4}>
                  <Card.Img src={class10} className="img-fluid rounded" />
                </Col>
                <Col xs={7}>
                  <Card.Title>Class 10th</Card.Title>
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
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={() => handleNavigation('/interface/class11')}>
              <Row className="align-items-center">
                <Col xs={4}>
                  <Card.Img src={class11} className="img-fluid rounded" />
                </Col>
                <Col xs={7}>
                  <Card.Title>Class 11th</Card.Title>
                </Col>
                <Col xs={1} className="d-flex justify-content-end">
                  <BsChevronRight size={24} />
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Fourth Card */}
          <Col md={6} sm={12} className="mb-4">
            <Card className="p-3" style={{ width: '100%', backgroundColor: 'lightcyan' }} onClick={() => handleNavigation('/interface/class12')}>
              <Row className="align-items-center">
                <Col xs={4}>
                  <Card.Img src={class12} className="img-fluid rounded" />
                </Col>
                <Col xs={7}>
                  <Card.Title>Class 12th</Card.Title>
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

export default Interface;
