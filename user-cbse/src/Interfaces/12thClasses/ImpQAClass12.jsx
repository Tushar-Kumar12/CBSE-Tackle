import { Card, Row, Col, Container, Spinner } from 'react-bootstrap';
import { BsChevronRight } from 'react-icons/bs';
import physics from '../../../public/logos/physics.jpg';
import chemistry from '../../../public/logos/chemistry.jpg';
import math from '../../../public/logos/maths.jpg';
import biology from '../../../public/logos/biology.jpg';
import english from '../../../public/logos/english.jpg';
import accountancy from '../../../public/logos/accountancy.png';
import business from '../../../public/logos/bussiness.jpg';
import economics from '../../../public/logos/economics.jpg';
import history from '../../../public/logos/history.jpg';
import politicalScience from '../../../public/logos/political.jpg';
import geography from '../../../public/logos/geography.png';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ImpQAClass12() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const navigateToImpQA = async (path, subjectName) => {
    setLoading(true);
    await delay(2000);
    navigate(path, { state: { className: '12', subject: subjectName } });
    setLoading(false);
  };

  const subjects = [
    { name: 'Physics', image: physics, path: '/interfaces/12class/impqa/physics' },
    { name: 'Chemistry', image: chemistry, path: '/interfaces/12class/impqa/chemistry' },
    { name: 'Math', image: math, path: '/interfaces/12class/impqa/math' },
    { name: 'Biology', image: biology, path: '/interfaces/12class/impqa/biology' },
    { name: 'English', image: english, path: '/interfaces/12class/impqa/english' },
    { name: 'Accountancy', image: accountancy, path: '/interfaces/12class/impqa/accountancy' },
    { name: 'Business Studies', image: business, path: '/interfaces/12class/impqa/business' },
    { name: 'Economics', image: economics, path: '/interfaces/12class/impqa/economics' },
    { name: 'History', image: history, path: '/interfaces/12class/impqa/history' },
    { name: 'Political Science', image: politicalScience, path: '/interfaces/12class/impqa/politicalscience' },
    { name: 'Geography', image: geography, path: '/interfaces/12class/impqa/geography' },
  ];

  return (
    <Container className="p-4">
      <div>/<a href="/interface/nav">class12</a>/<a href="/interface/class12">Important Questions</a>/</div>
      <div style={{ border: '0px solid black', padding: '10px' }}>
        <Row>
          {subjects.map((subject, index) => (
            <Col key={index} md={6} sm={12} className="mb-4">
              <Card
                className="p-3"
                style={{ width: '100%', backgroundColor: 'lightcyan' }}
                onClick={() => navigateToImpQA(subject.path, subject.name)}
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

export default ImpQAClass12;