import React, { useContext } from "react";
import { Card, Button } from "react-bootstrap";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <Card className="h-100 shadow-sm border-0">

      <Card.Img
        variant="top"
        src={product.image}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <Card.Body className="d-flex flex-column">

        <Card.Title className="fw-bold">
          {product.name}
        </Card.Title>

        <Card.Text className="text-muted small">
          {product.description}
        </Card.Text>

        <h5 className="text-success fw-bold">
          ₹{Number(product.price).toFixed(2)}
        </h5>

        <Button
          variant="primary"
          className="mt-auto"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </Button>

      </Card.Body>
    </Card>
  );
};

export default ProductCard;