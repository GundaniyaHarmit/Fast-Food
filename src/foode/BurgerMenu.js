import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Spinner } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

const BurgerMenu = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {

    const foodProducts = [
      {
        id: 1,
        name: "Classic Burger",
        description: "Juicy grilled patty with fresh lettuce, tomato and cheese.",
        price: "₹149",
        image: "https://img.freepik.com/free-photo/front-view-burger-stand_141793-15542.jpg"
      },
      {
        id: 2,
        name: "Cheese Burger",
        description: "Loaded with melted cheddar cheese and crispy vegetables.",
        price: "₹169",
        image: "https://www.oliveandmango.com/images/uploads/2021_06_21_classic_grilled_cheeseburger_1.jpg"
      },
      {
        id: 3,
        name: "Double Patty Burger",
        description: "Two juicy patties with double cheese and sauces.",
        price: "₹199",
        image: "https://img.freepik.com/free-photo/tasty-burger-with-fries_144627-24415.jpg"
      },
      {
        id: 4,
        name: "Veggie Burger",
        description: "Healthy vegetable patty with fresh toppings.",
        price: "₹139",
        image: "https://img.freepik.com/free-photo/vegan-burger_1339-1546.jpg"
      },
      {
        id: 5,
        name: "Chicken Burger",
        description: "Crispy fried chicken with creamy mayonnaise sauce.",
        price: "₹179",
        image: "https://www.themediterraneandish.com/wp-content/uploads/2024/05/Chicken-Burger-16.jpg"
      },
      {
        id: 6,
        name: "Spicy Burger",
        description: "Hot and spicy burger with special spicy sauce.",
        price: "₹159",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvixFHN2QC1ogva3enA9cHZiLf3q1KWrvJ7w&s"
      },
      {
        id: 7,
        name: "Hamburger",
        description: "A hamburger is a popular, iconic sandwich consisting of a cooked, savory ground beef patty (typically 15-30% fat) served inside a sliced, toasted bun.",
        price: "₹100",
        image: "https://mccormick.widen.net/content/ji25ygaxak/webp/McCormick_Grilled_Hamburger_2025_1620x1020.webp"
      },
      {
        id: 8,
        name: "Juicy Lucy",
        description: "A Juicy Lucy (or Jucy Lucy) is a Minnesota-invented cheeseburger featuring molten, liquid cheese sealed inside the beef patty rather than placed on top. ",
        price: "₹200",
        image: "https://cdn.sanity.io/images/fr9flhkd/main/133a76a714125a041b82308521c35db0fb415b44-1800x1100.jpg?fm=webp&q=75&w=1280"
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
      <h1 className="fw-bold mb-4 text-center">Burger Menu</h1>
      {/* Filters */}
      <Row className="mb-4 bg-light p-3 rounded shadow-sm">
        <Col md={6} className="mb-3 mb-md-0">
          <Form.Control type="text" placeholder="Search food..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </Col>
        <Col md={6}>
          <Form.Select value={category} onChange={(e) => setCategory(e.target.value)} >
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

export default BurgerMenu;