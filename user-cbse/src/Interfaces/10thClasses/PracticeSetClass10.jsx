import { Card, Row, Col, Container, Spinner } from 'react-bootstrap';
import { BsChevronRight } from 'react-icons/bs';
import Maths from '../../../public/logos/maths.jpg';
import science from '../../../public/logos/science.png';
import socialScience from '../../../public/logos/socialScience.jpg';
import english from '../../../public/logos/english.jpg';
import hindi from '../../../public/logos/hindi.jpg';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PracticeSetClass10() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const navigateToPracticeSet = async (path, subjectName) => {
    setLoading(true);
    await delay(2000);
    navigate(path, { state: { className: '10', subject: subjectName } });
    setLoading(false);
  };

  const subjects = [
    { name: 'Math', image: Maths, path: '/interfaces/10class/practicesets/math' },
    { name: 'Science', image: science, path: '/interfaces/10class/practicesets/science' },
    { name: 'Social Science', image: socialScience, path: '/interfaces/10class/practicesets/socialscience' },
    { name: 'English', image: english, path: '/interfaces/10class/practicesets/english' },
    { name: 'Hindi', image: hindi, path: '/interfaces/10class/practicesets/hindi' },
  ];

  return (
    <Container className="p-4">
      <div>/<a href="/interface/nav">class10</a>/<a href="/interface/class10">Practice Sets</a>/</div>
      <div style={{ border: '0px solid black', padding: '10px' }}>
        <Row>
          {subjects.map((subject, index) => (
            <Col key={index} md={6} sm={12} className="mb-4">
              <Card
                className="p-3"
                style={{ width: '100%', backgroundColor: 'lightcyan' }}
                onClick={() => navigateToPracticeSet(subject.path, subject.name)}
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

export default PracticeSetClass10;
