import { Card, Button, Container, Row, Col } from 'react-bootstrap';

function HomeCards() {
  const cardsData = [
    {
      title: "10th Class Question Papers with Answers",
      text: "Get access to previous year question papers and their solutions for class 10th.",
      buttonText: "View Papers",
      buttonLink: "/class10-papers",
      imgSrc: "https://via.placeholder.com/150?text=Class+10+Papers", // Example image
    },
    {
      title: "12th Class Question Papers with Answers",
      text: "Find solved question papers for class 12th to enhance your preparation.",
      buttonText: "View Papers",
      buttonLink: "/class12-papers",
      imgSrc: "https://via.placeholder.com/150?text=Class+12+Papers", // Example image
    },
    {
      title: "Join Competition",
      text: "Participate in exciting competitions and test your skills.",
      buttonText: "Join Now",
      buttonLink: "/competition",
      imgSrc: "https://via.placeholder.com/150?text=Competition", // Example image
    },
    {
      title: "Study Materials",
      text: "Explore study materials, notes, and guides for all subjects.",
      buttonText: "Explore",
      buttonLink: "/study-materials",
      imgSrc: "https://via.placeholder.com/150?text=Study+Materials", // Example image
    },
    {
      title: "Latest News",
      text: "Stay updated with the latest news and updates about CBSE exams and education.",
      buttonText: "Read More",
      buttonLink: "/latest-news",
      imgSrc: "https://via.placeholder.com/150?text=Latest+News", // Example image
    },
  ];

  return (
    <Container className="mt-4">
      <Row className="g-4">
        {cardsData.map((card, index) => (
          <Col key={index} xs={6} sm={6} md={4} lg={3}>
            <Card style={{ width: '100%' }}>
              <Card.Img variant="top" src={card.imgSrc} alt={card.title} />
              <Card.Body style={{backgroundColor:' #0dfdf761'}}>
                <Card.Title>{card.title}</Card.Title>
                <Card.Text>{card.text}</Card.Text>
                <Button
                  variant="primary"
                  href={card.buttonLink}
                  style={{ backgroundColor: "#19e6e6", border: "none" }}
                >
                  {card.buttonText}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default HomeCards;
