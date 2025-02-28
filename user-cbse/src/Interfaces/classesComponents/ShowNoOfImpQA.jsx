import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Card, Row, Col, Container, Spinner } from "react-bootstrap";
import { BsChevronRight } from "react-icons/bs";
import PDFIcon from "../../../public/logos/pdf.png"; // Ensure this path is correct
import axios from "axios";

function ShowNoOfImpQA() {
  const location = useLocation();
  const { className, subject } = location.state || {}; // Get class & subject from route state

  const [impQAs, setImpQAs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch important questions from API
  useEffect(() => {
    if (!className || !subject) return;

    axios
      .get("http://localhost:3002/show/impqa", {
        params: { class: className, subject: subject },
      })
      .then((res) => {
        console.log("API Response:", res.data);

        if (res.data && Array.isArray(res.data.data)) {
          setImpQAs(res.data.data);
        } else {
          console.error("Unexpected API response format:", res.data);
          setImpQAs([]); // Fallback to empty array
        }
      })
      .catch((err) => {
        console.error("Error fetching important questions:", err);
        alert("Something went wrong while fetching important questions.");
        setImpQAs([]);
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

    console.log("Opening PDF:", pdfLink);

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
      <h2>{className} Class - {subject} Important Questions</h2>
      <div>
        /<a href="/interface/nav">Class {className}</a>/{" "}
        <a href="/interface/class9">Important Questions</a>/{" "}
        <a href={`/class${className}/impqa`}>{subject} Important Questions</a>/
      </div>

      <div style={{ padding: "10px" }}>
        {loading ? (
          <div className="d-flex justify-content-center mt-4">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : impQAs.length === 0 ? (
          <p>No important questions available at the moment.</p>
        ) : (
          <Row>
            {impQAs.map((set, index) => (
              <Col md={6} sm={12} className="mb-4" key={set._id || index}>
                <Card
                  className="p-3"
                  style={{ backgroundColor: "lightcyan", cursor: "pointer" }}
                  onClick={() => openPDF(set.pdf)}
                >
                  <Row className="align-items-center">
                    <Col xs={4}>
                      <Card.Img
                        src={PDFIcon}
                        className="img-fluid rounded"
                        alt={`Important Questions Set ${index + 1} Icon`}
                      />
                    </Col>
                    <Col xs={7}>
                      <Card.Title>{set.subject} Important Questions {index + 1}</Card.Title>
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

export default ShowNoOfImpQA;
