import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Spinner } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

const PizzaMenu = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {

    const foodProducts = [
      {
        id: 1,
        name: "Margherita Pizza",
        description: "Classic pizza with fresh tomato sauce and mozzarella cheese.",
        price: "₹199",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP0HbRY0SsECXq3XHqjXUBw3CqK1VfE5PX1w&s"
      },
      {
        id: 2,
        name: "Pepperoni Pizza",
        description: "Loaded with spicy pepperoni and melted cheese.",
        price: "₹249",
        image: "https://cdn.uengage.io/uploads/4580/image-397686-1709290914.jpeg"
      },
      {
        id: 3,
        name: "Veggie Pizza",
        description: "Topped with fresh vegetables and mozzarella cheese.",
        price: "₹229",
        image: "https://media.istockphoto.com/id/692325810/photo/fresh-homemade-vegetarian-pizza.jpg?s=612x612&w=0&k=20&c=R3rC_owvnxO7ourbrX7YQGnoHtEXtn_eHfGhoyfZ-Vs="
      },
      {
        id: 4,
        name: "Cheese Burst Pizza",
        description: "Extra cheese loaded pizza for cheese lovers.",
        price: "₹279",
        image: "https://www.dominos.co.in//files/items/_1346164951.jpg"
      },
      {
        id: 5,
        name: "Farmhouse Pizza",
        description: "Loaded with onion, capsicum, tomato and mushrooms.",
        price: "₹259",
        image: "https://images.raasakarts.com/insecure/fit/1000/1000/ce/0/plain/https://rasakart-assets.s3.ap-south-1.amazonaws.com/3fa229/prods/BBIrfQULepacqA8jkktm7OffO7p1ph1MavlZ58TF.jpg@webp"
      },
      {
        id: 6,
        name: "Paneer Pizza",
        description: "Indian style pizza with paneer cubes and spices.",
        price: "₹269",
        image: "https://tiimg.tistatic.com/fp/1/007/794/hygienically-prepared-mouthwatering-delicious-tasty-frozen-tandoor-paneer-pizza-621.jpg"
      },
      {
        id: 7,
        name: "Pizza Capricciosa",
        description: "Pizza Capricciosa is a classic, savory Italian pizza topped with tomato sauce, mozzarella cheese, prosciutto (or cooked ham), artichokes, mushrooms, and olives.",
        price: "₹100",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4V1tVNHRIaYv8y6_pP39ujvODSVVtJDhUnZPvM2kFcryJscAQUDzWI14h7zgLVqWBmCJ6FarXdspBlToAGHZwvxIMqktxnMX814Bzpw&s=10"
      },
      {
        id: 8,
        name: "Detroit-style pizza",
        description: "Detroit-style pizza is a rectangular, thick-crust pizza originating from 1940s Detroit, characterized by a airy, focaccia-like dough, crispy fried edges, and brick cheese.",
        price: "₹200",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh5uFZDnThZWZ2S687KY_D9K-_SjhzsW4HkidEa-dU6FCa97_yAyipSXRXf8rt1bnm1G1yRNqiFXVFLTWH92OdC7fLwhOpxbcUW4v8gk4&s=10"
      }
    ];

    setTimeout(() => {
      setProducts(foodProducts);
      setLoading(false);
    }, 1000);

  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;

  });

  return (
    <Container className="py-5">

      <h1 className="fw-bold mb-4 text-center">Pizza Menu</h1>

      {/* Filters */}

      <Row className="mb-4 bg-light p-3 rounded shadow-sm">

        <Col md={6} className="mb-3 mb-md-0">
          <Form.Control
            type="text"
            placeholder="Search food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>

        <Col md={6}>
          <Form.Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </Form.Select>
        </Col>

      </Row>

      {/* Product Grid */}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-5 text-muted">
          No food found
        </div>
      ) : (
        <Row className="g-4">
          {filteredProducts.map((product) => (
            <Col key={product.id} sm={6} md={4} lg={3}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      )}

    </Container>
  );
};

export default PizzaMenu;