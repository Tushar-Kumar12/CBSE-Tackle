import { useState } from 'react';
import { Card, Form, Button, ListGroup, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function Ideas() {
  const [ideas, setIdeas] = useState([]); // State to store ideas
  const [formInput, setFormInput] = useState({ name: '', idea: '', class: '' }); // State for form inputs

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formInput.name && formInput.idea && formInput.class) {
      setIdeas([...ideas, formInput]); // Add new idea to the list
      setFormInput({ name: '', idea: '', class: '' }); // Reset the form
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormInput({ ...formInput, [name]: value });
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Share Your Ideas</h1>

      {/* Idea Submission Form */}
      <Card className="mb-4 shadow" >
        <Card.Body >
          {/* <h4 className="card-title mb-3">Submit Your Idea</h4> */}
          <Form onSubmit={handleSubmit}>
            {/* Name Input */}
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>Your Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" name="name" value={formInput.name} onChange={handleChange} required/>
            </Form.Group>

            {/* Class Selection */}
            <Form.Group className="mb-3" controlId="class">
              <Form.Label>Your Class</Form.Label>
              <Form.Select name="class" value={formInput.class} onChange={handleChange} required>
                <option value="">Select your class</option>
                <option value="9">9th</option>
                <option value="10">10th</option>
                <option value="11">11th</option>
                <option value="12">12th</option>
              </Form.Select>
            </Form.Group>

            {/* Idea Input */}
            <Form.Group className="mb-3" controlId="idea">
              <Form.Label>Your Idea</Form.Label>
              <Form.Control as="textarea" rows={4} placeholder="Share your idea here..." name="idea" value={formInput.idea} onChange={handleChange} required/>
            </Form.Group>

            {/* Submit Button */}
            <Button variant="primary" type="submit">Submit</Button>
          </Form>
        </Card.Body>
      </Card>

      {/* Display List of Ideas */}
      <Card className="shadow" >
        <Card.Body>
          <h4 className="card-title mb-3">Shared Ideas</h4>
          {ideas.length > 0 ? (
            <ListGroup>
              {ideas.map((item, index) => (
                <ListGroup.Item key={index}>
                  <strong>{item.name}</strong> (Class {item.class}): {item.idea}
                </ListGroup.Item>
              ))}
            </ListGroup>
          ) : (
            <Alert variant="info">No ideas shared yet. Be the first to share!</Alert>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

export default Ideas;
