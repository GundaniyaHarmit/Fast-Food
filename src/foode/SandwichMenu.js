import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Spinner } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

const SandwichMenu = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {

    const foodProducts = [
      {
        id: 1,
        name: "Veg Sandwich",
        description: "Fresh vegetables with butter and green chutney.",
        price: "₹99",
        image: "https://static.vecteezy.com/system/resources/thumbnails/053/699/791/small/simple-sandwich-with-whole-grain-bread-lettuce-tomato-hummus-on-wooden-board-photo.jpg"
      },
      {
        id: 2,
        name: "Grilled Sandwich",
        description: "Crispy grilled sandwich with cheese and veggies.",
        price: "₹119",
        image: "https://thumbs.dreamstime.com/b/veg-grilled-sandwich-served-ketchup-isolated-over-rustic-wooden-background-selective-focus-224440470.jpg"
      },
      {
        id: 3,
        name: "Cheese Sandwich",
        description: "Loaded with melted cheese and toasted bread.",
        price: "₹129",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn2hu3Fh0pIgy0yqsNByXN8whsc6ui-zDeFg&s"
      },
      {
        id: 4,
        name: "Paneer Sandwich",
        description: "Indian style paneer sandwich with spices.",
        price: "₹149",
        image: "https://media.istockphoto.com/id/1085142602/photo/paneer-tikka-sandwich-is-a-popular-indian-version-of-sandwich-using-cottage-cheese-curry-with.jpg?s=612x612&w=0&k=20&c=iB-7uxIUI5hExOAiKcFBbsb-B-rUYu0TfQQNyD0yy78="
      },
      {
        id: 5,
        name: "Chicken Sandwich",
        description: "Juicy chicken filling with mayonnaise.",
        price: "₹169",
        image: "https://img.freepik.com/free-photo/griddled-chicken-sandwich-closeup_1147-505.jpg?semt=ais_hybrid&w=740&q=80"
      },
      {
        id: 6,
        name: "Club Sandwich",
        description: "Triple layered sandwich with fresh vegetables and sauces.",
        price: "₹159",
        image: "https://thumbs.dreamstime.com/b/club-sandwich-white-plate-natural-colour-background-417617303.jpg"
      },
      {
        id: 7,
        name: "Reuben Sandwich",
        description: "Grilled corned beef, Swiss, sauerkraut, rye",
        price: "₹100",
        image: "https://www.allrecipes.com/thmb/G-xhxjG51mXIRWMpr-VQ6WdEUoo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/47717-reuben-sandwich-ii-mike-phillips-b77c676e6aaf45e280d34e0c668d8f2f.jpeg"
      },
      {
        id: 8,
        name: "Club Sandwich",
        description: "A triple-decker sandwich with toasted bread, bacon, chicken, lettuce, tomato.",
        price: "₹200",
        image: "https://www.foodandwine.com/thmb/tM060YA0Fd0UALCmPQ-5gGWyBqA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Classic-Club-Sandwich-FT-RECIPE0523-99327c9c87214026b9419b949ee13a9c.jpg"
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

      <h1 className="fw-bold mb-4 text-center">Sandwich Menu</h1>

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

export default SandwichMenu;