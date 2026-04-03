import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Spinner } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

const Menu = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/products");
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Levenshtein distance helper for auto-fixing spelling (Fuzzy search)
  const getEditDistance = (a, b) => {
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;
    const matrix = [];
    for (let i = 0; i <= b.length; i++) matrix[i] = [i];
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= b.length; i++) {
      for (let j = 1; j <= a.length; j++) {
        if (b.charAt(i - 1) === a.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1, // substitution
            Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1) // insertion & deletion
          );
        }
      }
    }
    return matrix[b.length][a.length];
  };

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    let matchesSearch = true;
    if (search.trim() !== "") {
      const searchStr = search.toLowerCase().trim();
      const targetStr = product.name.toLowerCase().trim();
      
      // If no exact match or substring match, run fuzzy match logic
      if (!targetStr.includes(searchStr)) {
        const searchWords = searchStr.split(/\s+/);
        const targetWords = targetStr.split(/\s+/);
        
        let allWordsMatch = true;
        for (const sw of searchWords) {
          let matchFound = false;
          for (const tw of targetWords) {
            if (tw.includes(sw)) {
              matchFound = true;
              break;
            }
            // Allow 1 typo for small words, 2 for larger words
            const maxDistance = sw.length <= 4 ? 1 : 2;
            const prefix = tw.substring(0, sw.length);
            
            // Check spelling against word or prefix of the word
            if (getEditDistance(sw, prefix) <= maxDistance || getEditDistance(sw, tw) <= maxDistance) {
              matchFound = true;
              break;
            }
          }
          if (!matchFound) {
            allWordsMatch = false;
            break;
          }
        }
        matchesSearch = allWordsMatch;
      }
    }

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <Container className="py-5">

      <h1 className="fw-bold mb-4 text-center">Fast Food Menu</h1>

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

export default Menu;