import { useState } from 'react';
import { Card, Accordion, Form, Button, Alert, ListGroup } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function Help() {
  const [formInput, setFormInput] = useState({ name: '', email: '', message: '' }); // Contact form state
  const [submitted, setSubmitted] = useState(false); // Form submission status

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormInput({ name: '', email: '', message: '' }); // Reset form fields
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormInput((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Need Help?</h1>

      {/* FAQ Section */}
      <Card className="mb-4 shadow">
        <Card.Body>
          <h4 className="card-title mb-3">Frequently Asked Questions</h4>
          <Accordion defaultActiveKey="0">
            {/* FAQ Question 1 */}
            <Accordion.Item eventKey="0">
              <Accordion.Header>How can I share my ideas?</Accordion.Header>
              <Accordion.Body> Go to the <strong>Ideas</strong> section, fill out the form, and submit your idea. It will be displayed below for others to see!</Accordion.Body>
            </Accordion.Item>

            {/* FAQ Question 2 */}
            <Accordion.Item eventKey="1">
              <Accordion.Header>Who can see my ideas?</Accordion.Header>
              <Accordion.Body>Everyone visiting the <strong>Ideas</strong> page can see the ideas you share.</Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Card.Body>
      </Card>

      {/* Contact Us Form */}
      <Card className="mb-4 shadow">
        <Card.Body>
          <h4 className="card-title mb-3">Contact Us</h4>
          {submitted ? (
            <Alert variant="success">Thank you for reaching out! We&#39;ll get back to you soon.</Alert>
          ) : (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Your Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" name="name" value={formInput.name} onChange={handleChange} required/>
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Your Email</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" name="email" value={formInput.email} onChange={handleChange} required/>
              </Form.Group>

              <Form.Group className="mb-3" controlId="message">
                <Form.Label>Your Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Write your message here..." name="message" value={formInput.message} onChange={handleChange} required/>
              </Form.Group>

              <Button variant="primary" type="submit">Submit</Button>
            </Form>
          )}
        </Card.Body>
      </Card>

      {/* Resources Section */}
      <Card className="shadow">
        <Card.Body>
          <h4 className="card-title mb-3">Additional Resources</h4>
          <ListGroup>
            <ListGroup.Item>
              <a href="https://www.cbsenext.com" target="_blank" rel="noopener noreferrer">CBSE Official Website</a>
            </ListGroup.Item>
            <ListGroup.Item>
              <a href="https://www.khanacademy.org" target="_blank" rel="noopener noreferrer">Khan Academy</a>
            </ListGroup.Item>
            <ListGroup.Item>
              <a href="https://www.ncert.nic.in" target="_blank" rel="noopener noreferrer">NCERT Resources</a>
            </ListGroup.Item>
          </ListGroup>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Help;
