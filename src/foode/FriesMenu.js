import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Spinner } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

const FriesMenu = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {

    const foodProducts = [
      {
        id: 1,
        name: "Classic French Fries",
        description: "Crispy golden potato fries with light salt seasoning.",
        price: "₹99",
        image: "https://img.freepik.com/free-photo/crispy-french-fries-with-ketchup-mayonnaise_1150-26588.jpg?semt=ais_rp_progressive&w=740&q=80"
      },
      {
        id: 2,
        name: "Cheese Fries",
        description: "Hot fries topped with melted cheddar cheese.",
        price: "₹129",
        image: "https://static.vecteezy.com/system/resources/thumbnails/050/393/583/small/crispy-loaded-french-fries-with-cheese-sauce-and-bacon-photo.jpg"
      },
      {
        id: 3,
        name: "Peri Peri Fries",
        description: "Spicy peri peri seasoned fries with special spices.",
        price: "₹119",
        image: "https://vanlavino.com/wp-content/uploads/2024/07/67268.jpg"
      },
      {
        id: 4,
        name: "Masala Fries",
        description: "Indian style masala fries with spicy seasoning.",
        price: "₹109",
        image: "https://phoranmasala.com/cdn/shop/articles/masala-fries-recipe-crispy-indian-style-potato-fries-with-phoran-masala.png?v=1759689235"
      },
      {
        id: 5,
        name: "Loaded Fries",
        description: "Fries topped with cheese, sauces and herbs.",
        price: "₹149",
        image: "https://static.vecteezy.com/system/resources/thumbnails/041/912/528/small/ai-generated-greasy-and-indulgent-loaded-cheese-fries-generative-ai-photo.jpeg"
      },
      {
        id: 6,
        name: "Garlic Fries",
        description: "Crispy fries tossed in garlic butter seasoning.",
        price: "₹129",
        image: "https://www.suziethefoodie.com/wp-content/uploads/2025/10/garlic-fries-recipes.png"
      },
      {
        id: 7,
        name: "Tater tots",
        description: "Tater Tots are a popular American side dish made from grated potatoes formed into small, crispy, cylindrical shapes and deep-fried or baked",
        price: "₹100",
        image: "https://www.seriouseats.com/thmb/aYoOOguiwKicWMgUwMYCPVFIjPA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20220202-tater-tots-vicky-wasik-10-8bb287641ace4c1a99dcf8ccdd69a1af.jpg"
      },
      {
        id: 8,
        name: "Potato Wedges",
        description: "Potato wedges are thick, wedge-shaped slices of unpeeled potatoes that are baked or fried until golden and crispy on the outside while remaining soft and fluffy inside.",
        price: "₹200",
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2020/10/potato-wedges-recipe.jpg"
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

      <h1 className="fw-bold mb-4 text-center">French Fries Menu</h1>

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

export default FriesMenu;