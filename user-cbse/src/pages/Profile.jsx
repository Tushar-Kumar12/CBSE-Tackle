import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Container, Card, Spinner, Alert, Form, Button } from "react-bootstrap";
import "../css/Profile.css";

const defaultPic = "/logos/profilePicture.png"; // Default profile picture

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [updatedUser, setUpdatedUser] = useState({});
  const fileInputRef = useRef(null);

  useEffect(() => {
    axios
      .get("/api/profile")
      .then((response) => {
        setUser(response.data);
        setUpdatedUser(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load profile data!");
        setLoading(false);
      });
  }, []);

  const handleEditClick = () => setIsEditing(true);
  const handleInputChange = (e) => setUpdatedUser({ ...updatedUser, [e.target.name]: e.target.value });

  const handleSave = () => {
    axios
      .patch("/api/profile/update", updatedUser)
      .then((response) => {
        setUser(response.data);
        setIsEditing(false);
      })
      .catch(() => alert("Failed to update profile!"));
  };

  const handleProfilePicClick = () => fileInputRef.current.click();

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePic", file);

    axios
      .post("/api/profile/upload", formData)
      .then((response) => {
        setUser({ ...user, profilePic: response.data.profilePic });
      })
      .catch(() => alert("Failed to upload profile picture!"));
  };

  if (loading) {
    return (
      <Container className="profile-container">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="profile-container">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="profile-container">
      <Card className="profile-card">
        <div className="profile-pic-container">
          <Card.Img
            variant="top"
            src={user.profilePic && user.profilePic !== "false" ? user.profilePic : defaultPic}
            className="profile-pic"
            onClick={handleProfilePicClick}
          />
          <div className="camera-overlay" onClick={handleProfilePicClick}>
            <i className="bi bi-camera camera-icon"></i>
          </div>
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} style={{ display: "none" }} />
        </div>

        <Card.Body>
          {isEditing ? (
            <>
              <Form>
                <Form.Group>
                  <Form.Label>First Name</Form.Label>
                  <Form.Control type="text" name="firstName" value={updatedUser.firstName} onChange={handleInputChange} />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Last Name</Form.Label>
                  <Form.Control type="text" name="lastName" value={updatedUser.lastName} onChange={handleInputChange} />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" value={updatedUser.email} onChange={handleInputChange} disabled />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Mobile</Form.Label>
                  <Form.Control type="text" name="mobileNumber" value={updatedUser.mobileNumber} onChange={handleInputChange} />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Class</Form.Label>
                  <Form.Control type="text" name="standard" value={updatedUser.standard} onChange={handleInputChange} />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Gender</Form.Label>
                  <Form.Control as="select" name="gender" value={updatedUser.gender} onChange={handleInputChange}>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </Form.Control>
                </Form.Group>
              </Form>
              <Button variant="success" onClick={handleSave} className="mt-3">Save</Button>
              <Button variant="secondary" onClick={() => setIsEditing(false)} className="mt-3 ms-2">Cancel</Button>
            </>
          ) : (
            <>
              <h2>{user.firstName} {user.lastName}</h2>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Mobile:</strong> {user.mobileNumber || "Not Provided"}</p>
              <p><strong>Class:</strong> {user.standard}</p>
              <p><strong>Gender:</strong> {user.gender}</p>
              <Button variant="primary" onClick={handleEditClick}>Edit Profile</Button>
            </>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Profile;
