import React, { useState, useContext } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const PaymentForm = () => {
  const { cart, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    address: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  if (cart.length === 0 && !success) {
    navigate('/cart');
    return null;
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Mock API call
    fetch('http://localhost:5000/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart, paymentDetails: formData, userId: user?.id })
    })
      .then(res => res.json())
      .then(data => {
        if (data.message) {
          setSuccess(`Order Placed Successfully! Order ID: #${data.orderId}`);
          clearCart();
        } else {
          setError('Payment failed. Try again.');
        }
        setLoading(false);
      })
      .catch(err => {
        setError('An error occurred during payment.');
        setLoading(false);
      });
  };

  if (success) {
    return (
      <Container className="py-5 text-center min-vh-50 d-flex flex-column justify-content-center align-items-center">
        <div className="p-5 bg-success bg-opacity-10 text-success rounded-4 shadow-sm border border-success">
          <h2 className="mb-3 fw-bold">Payment Successful!</h2>
          <p className="lead">{success}</p>
          <Button variant="success" className="mt-4 px-4 py-2" onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5 min-vh-50">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <div className="bg-body-tertiary p-5 rounded-4 shadow-sm border">
            <h2 className="text-center fw-bold mb-4">Checkout Process</h2>
            <div className="mb-4 text-center">
              <span className="h5 text-muted">Total Amount: </span>
              <span className="h4 fw-bold text-success">${Number(getCartTotal()).toFixed(2)}</span>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <h5 className="mb-3 border-bottom pb-2">Shipping Details</h5>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" name="name" required value={formData.name} onChange={handleChange} />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Label>Address</Form.Label>
                <Form.Control as="textarea" rows={2} name="address" required value={formData.address} onChange={handleChange} />
              </Form.Group>

              <h5 className="mb-3 border-bottom pb-2">Payment Details</h5>
              <Form.Group className="mb-3">
                <Form.Label>Name on Card</Form.Label>
                <Form.Control type="text" name="cardName" required value={formData.cardName} onChange={handleChange} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Card Number</Form.Label>
                <Form.Control type="text" placeholder="1234 5678 9101 1121" name="cardNumber" required value={formData.cardNumber} onChange={handleChange} />
              </Form.Group>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-4">
                    <Form.Label>Expiry Date</Form.Label>
                    <Form.Control type="text" placeholder="MM/YY" name="expiry" required value={formData.expiry} onChange={handleChange} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-4">
                    <Form.Label>CVV</Form.Label>
                    <Form.Control type="text" placeholder="123" name="cvv" required value={formData.cvv} onChange={handleChange} />
                  </Form.Group>
                </Col>
              </Row>

              <Button variant="primary" type="submit" className="w-100 py-3 fw-bold fs-5 shadow-sm" disabled={loading}>
                {loading ? 'Processing...' : `Pay $${Number(getCartTotal()).toFixed(2)}`}
              </Button>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default PaymentForm;
