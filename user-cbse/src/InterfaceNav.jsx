import { Nav, Navbar, Container, Modal, Dropdown } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import logo from '../public/logo.png';
import DEFAULT_PROFILE_PIC from '../public/logos/profilePicture.png'; 
import './css/InterfaceNav.css'; 

function InterfaceNav() {
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState({ firstName: null, profilePic: DEFAULT_PROFILE_PIC });

  useEffect(() => {
    const token = Cookies.get('jwtToken');
    if (token) {
      const firstName = Cookies.get('firstName') || 'User';
      let profilePic = Cookies.get('profilePic');

      if (!profilePic || profilePic === "false") {
        profilePic = DEFAULT_PROFILE_PIC;
      }

      setUser({ firstName, profilePic });
    }
  }, []);

  const handleLogout = () => {
    Cookies.remove('jwtToken');
    Cookies.remove('firstName');
    Cookies.remove('profilePic');
    setUser({ firstName: null, profilePic: DEFAULT_PROFILE_PIC });
    alert('You have been logged out.');
    window.location.href = "/";
  };

  return (
    <Container fluid>
      <Navbar bg="dark" data-bs-theme="dark" className="custom-navbar">
        <Container>
          <Navbar.Brand>
            <img
              src={logo}
              width="33"
              height="45"
              onClick={() => setShowModal(true)}
              className="logo-icon"
              alt="Logo"
            />
            <span className="brand-text"><b> CBSE Tackle</b></span>
          </Navbar.Brand>

          <Nav className="m-auto fw-bold">
  <Nav.Link
    as={NavLink}
    to="/interface/nav"
    className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
  >
    Classes
  </Nav.Link>

  <Nav.Link
    as={NavLink}
    to="/ideas"
    className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
  >
    Ideas MeetUp
  </Nav.Link>

  <Nav.Link
    as={NavLink}
    to="/help"
    className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
  >
    Help
  </Nav.Link>
</Nav>


          {user.firstName ? (
            <ProfileDropdown
              firstName={user.firstName}
              profilePic={user.profilePic}
              onLogout={handleLogout}
            />
          ) : null}
        </Container>
      </Navbar>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>CBSE Tackle</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img src={logo} alt="Enlarged Logo" className="modal-logo" />
        </Modal.Body>
      </Modal>
    </Container>
  );
}

// eslint-disable-next-line react/prop-types
function ProfileDropdown({ firstName, profilePic, onLogout }) {
  return (
    <Dropdown align="end">
      <Dropdown.Toggle variant="dark" className="login-btn">
        <span className="user-name"> {firstName}</span>
        <img src={profilePic} alt="Profile" className="profile-icon" />
      </Dropdown.Toggle>
      <Dropdown.Menu className="custom-dropdown">
        <Dropdown.Item href="/profile">My Profile</Dropdown.Item>
        <Dropdown.Item href="/settings">Settings</Dropdown.Item>
        <Dropdown.Divider />
        <Dropdown.Item onClick={onLogout} className="logout-item">Logout</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default InterfaceNav;
