import { useState, useEffect } from 'react';
import { Navbar, Container, Modal, Button, Dropdown } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './Login';
import Cookies from 'js-cookie'; // Import js-cookie
import './css/HomeNav.css'; // Importing the scoped CSS file for responsive styling

// Default profile picture for users without a profile image
import DEFAULT_PROFILE_PIC from '../public/logos/profilePicture.png';

function HomeNav() {
  const [showLogoModal, setShowLogoModal] = useState(false); // Modal for the enlarged logo
  const [showLoginModal, setShowLoginModal] = useState(false); // Login/signup modal
  const [user, setUser] = useState({ firstName: null, profilePic: DEFAULT_PROFILE_PIC }); // User details

  useEffect(() => {
    // Check for token and fetch user details from cookies
    const token = Cookies.get('jwtToken');
    if (token) {
      const firstName = Cookies.get('firstName') || 'User';
      let profilePic = Cookies.get('profilePic');
  
      // Agar profilePic 'false', empty string, ya invalid hai toh default profile pic use karo
      if (!profilePic || profilePic === "false") {
        profilePic = DEFAULT_PROFILE_PIC;
      }
  
      setUser({ firstName, profilePic });
    }
  }, []);
  

  // Handle logout functionality
  const handleLogout = () => {
    Cookies.remove('jwtToken');
    Cookies.remove('firstName');
    Cookies.remove('profilePic'); // Remove profilePic from cookies
    setUser({ firstName: null, profilePic: DEFAULT_PROFILE_PIC });
    alert('You have been logged out.');
  };

  return (
    <>
      <Container fluid>
        <Navbar expand="sm" bg="skyblue" variant="light" className="navbar-custom">
          <Container>
            {/* Brand Logo */}
            <Navbar.Brand className="navbar-brand-custom">
              <img
                src="/logo.png"
                className="logo-img"
                onClick={() => setShowLogoModal(true)}
                alt="Logo"
              />
              <span className="brand-text">
                <b>CBSE Tackle</b>
              </span>
            </Navbar.Brand>

            {/* User Actions */}
            <Navbar.Text>
              {user.firstName ? (
                <ProfileDropdown
                  firstName={user.firstName}
                  profilePic={user.profilePic}
                  onLogout={handleLogout}
                />
              ) : (
                <Button
                  variant="dark"
                  className="login-btn"
                  onClick={() => setShowLoginModal(true)}
                >
                  Login / Signup
                </Button>
              )}
            </Navbar.Text>
          </Container>
        </Navbar>

        {/* Logo Modal */}
        <Modal show={showLogoModal} onHide={() => setShowLogoModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>CBSE Tackle</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <img
              src="/logo.png"
              alt="Enlarged Logo"
              style={{ width: '100%', height: 'auto' }}
            />
          </Modal.Body>
        </Modal>

        {/* Login Modal */}
        {showLoginModal && <Login setShowModal={setShowLoginModal} showModal={showLoginModal} />}
      </Container>
    </>
  );
}

// Profile Dropdown Component
// eslint-disable-next-line react/prop-types
function ProfileDropdown({ firstName, profilePic, onLogout }) {
  return (
    <Dropdown align="end">
      <Dropdown.Toggle variant="dark" className="login-btn d-flex align-items-center">
        <span className="me-2">Welcome, {firstName}</span>
        <img
          src={profilePic}
          alt="Profile"
          className="profile-icon"
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            border: '1px solid #ccc',
          }}
        />
      </Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item href="/settings">Settings</Dropdown.Item>
        <Dropdown.Item onClick={onLogout}>Logout</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default HomeNav;
