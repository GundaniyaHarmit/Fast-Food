import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = React.useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = React.useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name || e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        alert('Message sent successfully!');
        setFormData({ firstName: '', lastName: '', email: '', message: '' });
      } else {
        alert('Failed to send message.');
      }
    } catch (err) {
      console.error(err);
      alert('Error sending message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5">
      <Container>
        <div className="text-center mb-5">
          <h1 className="fw-bold display-4">Contact Us</h1>
          <p className="lead text-secondary max-w-75 mx-auto">
            Have a question or need assistance? Our team is here to help you make your home sparkle.
          </p>
        </div>

        <Row className="g-5">
          <Col lg={5}>
            <Card className="border-0 shadow-sm bg-primary text-white h-100 p-4 rounded-4">
              <Card.Body>
                <h3 className="fw-bold mb-4">Get In Touch</h3>
                <p className="mb-5 opacity-75">
                  Fill out the form and our team will get back to you within 24 hours.
                </p>

                <div className="d-flex flex-column gap-4 mt-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-white bg-opacity-25 p-3 rounded-circle">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h5 className="mb-1">Phone</h5>
                      <p className="mb-0 opacity-75">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-white bg-opacity-25 p-3 rounded-circle">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h5 className="mb-1">Email</h5>
                      <p className="mb-0 opacity-75">support@sparklinghomes.com</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-white bg-opacity-25 p-3 rounded-circle">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h5 className="mb-1">Office</h5>
                      <p className="mb-0 opacity-75">123 Clean Street, Sparkleville, NY 10001</p>
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={7}>
            <Card className="border-0 shadow-sm h-100 p-4 rounded-4">
              <Card.Body>
                <h3 className="fw-bold mb-4">Send a Message</h3>
                <Form onSubmit={handleSubmit}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">First Name</Form.Label>
                        <Form.Control type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" className="py-2" required />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Last Name</Form.Label>
                        <Form.Control type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" className="py-2" required />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Email Address</Form.Label>
                    <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" className="py-2" required />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold">Message</Form.Label>
                    <Form.Control as="textarea" rows={5} name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" required />
                  </Form.Group>

                  <Button variant="primary" type="submit" size="lg" className="w-100 rounded-pill d-flex justify-content-center align-items-center gap-2 fw-bold" disabled={loading}>
                    <Send size={20} />
                    {loading ? 'Sending...' : 'Send Message'}
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
