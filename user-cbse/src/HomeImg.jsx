import { Container, Row, Col, Button, Spinner } from 'react-bootstrap'; // Import Spinner component
import bgimage from '../public/imgHome.jpg';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie'; // Import js-cookie
import './css/HomeImg.css';

function HomeImg() {
    const [goToInterface, setGoToInterface] = useState(false);
    const [loading, setLoading] = useState(false); // To control spinner visibility
    const navigate = useNavigate();
    
    // Delay function
    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    useEffect(() => {
        //Cookies.remove('jwtToken');
        const navigateToInterface = async () => {
            if (goToInterface) {
                setLoading(true); // Show spinner before navigating
                await delay(2000); // 2-second delay
                const token = Cookies.get('jwtToken'); // Get token from cookies
                if (token) {
                    navigate('/interface/nav'); // Navigate if token exists
                } else {
                    alert("No token found. Please log in first.");
                }
                setLoading(false); // Hide spinner after navigation attempt
                setGoToInterface(false); // Reset the state to prevent repeated navigation
            }
        };

        navigateToInterface();
    }, [goToInterface]);

    function letsGo() {
        setGoToInterface(true); // Set goToInterface to true when the button is clicked
    }

    async function learnMore(){
        setLoading(true); // Show spinner before navigating
        await delay(2000); // 2-second delay
        setLoading(false); // Hide spinner after navigation attempt
        navigate('/learnmore')
    }
    return (
        <div style={{ display: "flex", flexDirection: "column", width: "100%", alignItems: "center", justifyContent: "center", position: "relative", height: '70%' }}>
            <div style={{ display: "flex", width: "100%" }}>
                <img src={bgimage} alt="" style={{ width: '99%', height: '80%' }} />
                <Container fluid style={{ position: "absolute", top: "34%", left: "119%", transform: "translate(-50%, -50%)", color: 'white' }}>
                    <Row>
                        <Col>
                            <h1 style={{ fontSize: '2.5vw', color: '#fff', fontWeight: 'bold' }}>WELCOME TO</h1>
                            <h1 style={{ fontSize: '4vw', color: '#19e6e6', fontWeight: 'bold' }}>CBSE TACKLE</h1>
                        </Col>
                    </Row>
                </Container>
                <Container fluid
                    style={{
                        position: "absolute",
                        top: "58%",
                        left: "69.2%",
                        color: "white",
                    }}
                >
                    <Row>
                        <Col style={{ width: "10px" }}>
                            <Button
                                onClick={learnMore}
                                className="responsive-button"  // Apply the class
                            >
                                Learn more
                            </Button>

                            <Button
                                onClick={letsGo} // Trigger letsGo function when clicked
                                className="responsive-button"  // Apply the class
                            >
                                Let&#39;s go
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Spinner will appear if loading is true */}
            {loading && (
                <div style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                }}>
                    <Spinner animation="border" variant="light" />
                </div>
            )}
        </div>
    );
}

export default HomeImg;
