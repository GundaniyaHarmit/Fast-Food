import React, { useContext } from 'react';
import { Container, Row, Col, ListGroup, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <Container className="py-5 text-center min-vh-50 d-flex flex-column justify-content-center align-items-center">
        <div className="p-5 bg-body-tertiary rounded-4 shadow-sm">
          <h2 className="mb-4">Your Cart is Empty</h2>
          <p className="text-muted mb-4">Looks like you haven't added anything to your cart yet.</p>
          <Button variant="primary" size="lg" onClick={() => navigate('/menu')}>Browse Menu</Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5 min-vh-50">
      <h1 className="fw-bold mb-4">Shopping Cart</h1>
      <Row>
        <Col lg={8} className="mb-4">
          <ListGroup variant="flush" className="bg-body-tertiary rounded-3 shadow-sm border p-3">
            {cart.map(item => (
              <ListGroup.Item key={item.id} className="bg-transparent border-bottom py-3 px-0">
                <Row className="align-items-center">
                  <Col md={2} sm={3} xs={4}>
                    <img src={item.image} alt={item.name} className="img-fluid rounded shadow-sm object-fit-cover w-100" style={{ height: '80px' }} />
                  </Col>
                  <Col md={4} sm={4} xs={8}>
                    <h5 className="mb-1 fw-bold">{item.name}</h5>
                    <Badge bg="secondary" className="mb-2">{item.category}</Badge>
                    <div className="lead text-success fw-bold">${Number(item.price).toFixed(2)}</div>
                  </Col>
                  <Col md={4} sm={5} xs={12} className="mt-3 mt-sm-0 d-flex justify-content-center justify-content-md-start align-items-center">
                    <Button variant="outline-secondary" size="sm" onClick={() => updateQuantity(item.id, -1)}><FaMinus /></Button>
                    <span className="mx-3 fw-bold fs-5">{item.quantity}</span>
                    <Button variant="outline-secondary" size="sm" onClick={() => updateQuantity(item.id, 1)}><FaPlus /></Button>
                  </Col>
                  <Col md={2} sm={12} xs={12} className="mt-3 mt-md-0 text-md-end text-center">
                    <Button variant="danger" size="sm" onClick={() => removeFromCart(item.id)}>
                      <FaTrash /> Remove
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
        <Col lg={4}>
          <div className="bg-body-tertiary rounded-3 shadow-sm border p-4 sticky-top" style={{ top: '100px' }}>
            <h4 className="fw-bold mb-4">Order Summary</h4>
            <div className="d-flex justify-content-between mb-3">
              <span className="text-muted">Subtotal ({cart.reduce((a, c) => a + c.quantity, 0)} items)</span>
              <span className="fw-bold">${Number(getCartTotal()).toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
              <span className="text-muted">Shipping</span>
              <span className="fw-bold">$0.00</span>
            </div>
            <div className="d-flex justify-content-between mb-4 mt-2">
              <span className="h5 fw-bold">Total</span>
              <span className="h4 fw-bold text-success">${Number(getCartTotal()).toFixed(2)}</span>
            </div>
            <Button
              variant="success"
              size="lg"
              className="w-100 fw-bold shadow-sm"
              onClick={() => navigate('/paymentform')}
            >
              Proceed to Checkout
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
