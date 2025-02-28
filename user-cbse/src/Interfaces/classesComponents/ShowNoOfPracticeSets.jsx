import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Card, Row, Col, Container, Spinner } from "react-bootstrap";
import { BsChevronRight } from "react-icons/bs";
import PracticeIcon from "../../../public/logos/pdf.png"; // Ensure this path is correct
import axios from "axios";

function ShowNoOfPracticeSets() {
  const location = useLocation();
  const { className, subject } = location.state || {}; // Get class & subject from route state

  const [practiceSets, setPracticeSets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch practice sets from API
  useEffect(() => {
    if (!className || !subject) return;

    axios
      .get("http://localhost:3002/show/practicesets", {
        params: { class: className, subject: subject },
      })
      .then((res) => {
        console.log("API Response:", res.data);

        if (res.data && Array.isArray(res.data.data)) {
          setPracticeSets(res.data.data);
        } else {
          console.error("Unexpected API response format:", res.data);
          setPracticeSets([]); // Fallback to empty array
        }
      })
      .catch((err) => {
        console.error("Error fetching practice sets:", err);
        alert("Something went wrong while fetching practice sets.");
        setPracticeSets([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [className, subject]);

  // Function to open the PDF
  const openPDF = (pdfLink) => {
    if (!pdfLink) {
      alert("PDF link not available.");
      return;
    }

    console.log("Opening PDF:", pdfLink);  // Debugging log

    // Ensure the Cloudinary URL forces inline display
    const formattedLink = pdfLink.includes("?")
      ? `${pdfLink}&fl_attachment=false`
      : `${pdfLink}?fl_attachment=false`;

    // Attempt to open PDF in a new tab
    const newTab = window.open(formattedLink, "_blank", "noopener,noreferrer");
    if (!newTab) {
      alert("Popup blocked! Please allow popups for this site.");
    }
};

  return (
    <Container className="p-4">
      <h2>{className} Class - {subject} Practice Sets</h2>
      <div>
        /<a href="/interface/nav">Class {className}</a>/{" "}
        <a href="/interface/class9">Practice Sets</a>/{" "}
        <a href={`/class${className}/practicesets`}>{subject} Practice Sets</a>/
      </div>

      <div style={{ padding: "10px" }}>
        {loading ? (
          <div className="d-flex justify-content-center mt-4">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : practiceSets.length === 0 ? (
          <p>No practice sets available at the moment.</p>
        ) : (
          <Row>
            {practiceSets.map((set, index) => (
              <Col md={6} sm={12} className="mb-4" key={set._id || index}>
                <Card
                  className="p-3"
                  style={{ backgroundColor: "lightcyan", cursor: "pointer" }}
                  onClick={() => openPDF(set.pdf)}
                >
                  <Row className="align-items-center">
                    <Col xs={4}>
                      <Card.Img
                        src={PracticeIcon}
                        className="img-fluid rounded"
                        alt={`Practice Set ${index + 1} Icon`}
                      />
                    </Col>
                    <Col xs={7}>
                      <Card.Title>{set.subject} Practice Set {index + 1}</Card.Title>
                      <p style={{ fontSize: "14px", color: "gray" }}>
                        PDF: {set.pdf ? "Available" : "Not Available"}
                      </p>
                    </Col>
                    <Col xs={1} className="d-flex justify-content-end">
                      <BsChevronRight size={24} />
                    </Col>
                  </Row>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </Container>
  );
}

export default ShowNoOfPracticeSets;
