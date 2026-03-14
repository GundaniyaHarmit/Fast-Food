import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Spinner } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

const Menu = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {

    const foodProducts = [
      {
        id: 1,
        name: "Pizaa",
        description: "Delicious cheesy pizza topped with fresh tomatoes, olives, and pepperoni.",
        price: 200,
        image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=400&q=80",
        category: "Fast Food"
      },
      {
        id: 2,
        name: "Burger",
        description: "Juicy grilled burger with lettuce, cheese, and special sauce.",
        price: 120,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
        category: "Fast Food"
      },
      {
        id: 3,
        name: "French Fries",
        description: "Crispy golden fries served with tomato ketchup.",
        price: 80,
        image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=400&q=80",
        category: "Fast Food"
      },
      {
        id: 4,
        name: "Sandwich",
        description: "Grilled sandwich filled with vegetables, cheese, and spicy sauce.",
        price: 90,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80",
        category: "Fast Food"
      },
      {
        id: 5,
        name: "Hot Dog",
        description: "Classic hot dog with sausage, mustard, and ketchup.",
        price: 110,
        image: "https://www.seriouseats.com/thmb/QJZXQHDXBfTiUSKstQ1uskJc31g=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/SEA-best-grilled-hot-dogs-recipe-hero-02-9d245c0d43874a3da13a7228682b0dce.jpg",
        category: "Fast Food"
      },
      {
        id: 6,
        name: "Fried Chicken",
        description: "Crispy fried chicken with a spicy and crunchy coating.",
        price: 220,
        image: "https://t4.ftcdn.net/jpg/09/76/77/31/360_F_976773163_HY80BFfWrxdyWLv3let65tHpslCl9a2G.jpg",
        category: "Fast Food"
      },
      {
        id: 7,
        name: "Tacos",
        description: "Mexican tacos filled with seasoned meat, lettuce, and cheese.",
        price: 150,
        image: "https://www.thefoodinmybeard.com/content/taco/whitepeople/wpt10.jpg",
        category: "Fast Food"
      },
      {
        id: 8,
        name: "Pasta",
        description: "Creamy Italian pasta cooked with herbs and parmesan cheese.",
        price: 180,
        image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=400&q=80",
        category: "Fast Food"
      },
      {
        id: 9,
        name: "Dal Pakwan",
        description: "A popular, traditional Sindhi breakfast dish featuring crisp-fried flatbreads (Pakwan) paired with a spiced, thick stew of split Bengal gram (chana dal)",
        price: 50,
        image: "https://www.nehascookbook.com/wp-content/uploads/2022/09/Dal-pakwan-chaat-WS-1.jpg",
        category: "Fast Food"
      },
      {
        id: 10,
        name: "Momos",
        description: "Veg momos are popular Tibetan-style steamed or fried dumplings, commonly enjoyed as a street food in India.",
        price: 50,
        image: "https://newhongkong.in/wp-content/uploads/2020/12/Easy-Steamed-Vegetable-Dumplings.jpeg",
        category: "Fast Food"
      },
      {
        id: 11,
        name: "Samosa",
        description: "A popular South Asian deep-fried or baked pastry featuring a crispy, flaky, golden-brown shell (often made from maida flour) filled with savory, spiced ingredients",
        price: 60,
        image: "https://stewwithsaba.com/wp-content/uploads/2024/02/IMG_3902-edited.jpg",
        category: "Fast Food"
      },
      {
        id: 12,
        name: "Water Ball",
        description: "Water balls, or Pani Puri, are popular Indian street food consisting of small, crispy, hollow dough balls (puris) filled with spiced mashed potatoes, chickpeas, and chutney.",
        price: 60,
        image: "https://i.pinimg.com/736x/1a/be/af/1abeaf7dc0a84d4180ed521233c8b3b8.jpg",
        category: "Fast Food"
      },
      {
        id: 13,
        name: "Classic Burger",
        description: "Juicy grilled patty with fresh lettuce, tomato and cheese.",
        price: "₹149",
        image: "https://img.freepik.com/free-photo/front-view-burger-stand_141793-15542.jpg",
        category: "Burger"
      },
      {
        id: 14,
        name: "Cheese Burger",
        description: "Loaded with melted cheddar cheese and crispy vegetables.",
        price: "₹169",
        image: "https://www.oliveandmango.com/images/uploads/2021_06_21_classic_grilled_cheeseburger_1.jpg",
        category: "Burger"
      },
      {
        id: 15,
        name: "Double Patty Burger",
        description: "Two juicy patties with double cheese and sauces.",
        price: "₹199",
        image: "https://img.freepik.com/free-photo/tasty-burger-with-fries_144627-24415.jpg",
        category: "Burger"
      },
      {
        id: 16,
        name: "Veggie Burger",
        description: "Healthy vegetable patty with fresh toppings.",
        price: "₹139",
        image: "https://img.freepik.com/free-photo/vegan-burger_1339-1546.jpg",
        category: "Burger"
      },
      {
        id: 17,
        name: "Chicken Burger",
        description: "Crispy fried chicken with creamy mayonnaise sauce.",
        price: "₹179",
        image: "https://www.themediterraneandish.com/wp-content/uploads/2024/05/Chicken-Burger-16.jpg",
        category: "Burger"
      },
      {
        id: 18,
        name: "Spicy Burger",
        description: "Hot and spicy burger with special spicy sauce.",
        price: "₹159",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvixFHN2QC1ogva3enA9cHZiLf3q1KWrvJ7w&s",
        category: "Burger"
      },
      {
        id: 19,
        name: "Hamburger",
        description: "A hamburger is a popular, iconic sandwich consisting of a cooked, savory ground beef patty (typically 15-30% fat) served inside a sliced, toasted bun.",
        price: "₹100",
        image: "https://mccormick.widen.net/content/ji25ygaxak/webp/McCormick_Grilled_Hamburger_2025_1620x1020.webp",
        category: "Burger"
      },
      {
        id: 20,
        name: "Juicy Lucy",
        description: "A Juicy Lucy (or Jucy Lucy) is a Minnesota-invented cheeseburger featuring molten, liquid cheese sealed inside the beef patty rather than placed on top. ",
        price: "₹200",
        image: "https://cdn.sanity.io/images/fr9flhkd/main/133a76a714125a041b82308521c35db0fb415b44-1800x1100.jpg?fm=webp&q=75&w=1280",
        category: "Burger"
      }, {
        id: 21,
        name: "Classic French Fries",
        description: "Crispy golden potato fries with light salt seasoning.",
        price: "₹99",
        image: "https://img.freepik.com/free-photo/crispy-french-fries-with-ketchup-mayonnaise_1150-26588.jpg?semt=ais_rp_progressive&w=740&q=80",
        category: "French Fries"
      },
      {
        id: 22,
        name: "Cheese Fries",
        description: "Hot fries topped with melted cheddar cheese.",
        price: "₹129",
        image: "https://static.vecteezy.com/system/resources/thumbnails/050/393/583/small/crispy-loaded-french-fries-with-cheese-sauce-and-bacon-photo.jpg",
        category: "French Fries"
      },
      {
        id: 23,
        name: "Peri Peri Fries",
        description: "Spicy peri peri seasoned fries with special spices.",
        price: "₹119",
        image: "https://vanlavino.com/wp-content/uploads/2024/07/67268.jpg",
        category: "French Fries"
      },
      {
        id: 24,
        name: "Masala Fries",
        description: "Indian style masala fries with spicy seasoning.",
        price: "₹109",
        image: "https://phoranmasala.com/cdn/shop/articles/masala-fries-recipe-crispy-indian-style-potato-fries-with-phoran-masala.png?v=1759689235",
        category: "French Fries"
      },
      {
        id: 25,
        name: "Loaded Fries",
        description: "Fries topped with cheese, sauces and herbs.",
        price: "₹149",
        image: "https://static.vecteezy.com/system/resources/thumbnails/041/912/528/small/ai-generated-greasy-and-indulgent-loaded-cheese-fries-generative-ai-photo.jpeg",
        category: "French Fries"
      },
      {
        id: 26,
        name: "Garlic Fries",
        description: "Crispy fries tossed in garlic butter seasoning.",
        price: "₹129",
        image: "https://www.suziethefoodie.com/wp-content/uploads/2025/10/garlic-fries-recipes.png",
        category: "French Fries"
      },
      {
        id: 27,
        name: "Tater tots",
        description: "Tater Tots are a popular American side dish made from grated potatoes formed into small, crispy, cylindrical shapes and deep-fried or baked",
        price: "₹100",
        image: "https://www.seriouseats.com/thmb/aYoOOguiwKicWMgUwMYCPVFIjPA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20220202-tater-tots-vicky-wasik-10-8bb287641ace4c1a99dcf8ccdd69a1af.jpg",
        category: "French Fries"
      },
      {
        id: 28,
        name: "Potato Wedges",
        description: "Potato wedges are thick, wedge-shaped slices of unpeeled potatoes that are baked or fried until golden and crispy on the outside while remaining soft and fluffy inside.",
        price: "₹200",
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2020/10/potato-wedges-recipe.jpg",
        category: "French Fries"
      },
      {
        id: 29,
        name: "Margherita Pizza",
        description: "Classic pizza with fresh tomato sauce and mozzarella cheese.",
        price: "₹199",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP0HbRY0SsECXq3XHqjXUBw3CqK1VfE5PX1w&s",
        category: "Pizza"
      },
      {
        id: 30,
        name: "Pepperoni Pizza",
        description: "Loaded with spicy pepperoni and melted cheese.",
        price: "₹249",
        image: "https://cdn.uengage.io/uploads/4580/image-397686-1709290914.jpeg",
        category: "Pizza"
      },
      {
        id: 31,
        name: "Veggie Pizza",
        description: "Topped with fresh vegetables and mozzarella cheese.",
        price: "₹229",
        image: "https://media.istockphoto.com/id/692325810/photo/fresh-homemade-vegetarian-pizza.jpg?s=612x612&w=0&k=20&c=R3rC_owvnxO7ourbrX7YQGnoHtEXtn_eHfGhoyfZ-Vs=",
        category: "Pizza"
      },
      {
        id: 32,
        name: "Cheese Burst Pizza",
        description: "Extra cheese loaded pizza for cheese lovers.",
        price: "₹279",
        image: "https://www.dominos.co.in//files/items/_1346164951.jpg",
        category: "Pizza"
      },
      {
        id: 33,
        name: "Farmhouse Pizza",
        description: "Loaded with onion, capsicum, tomato and mushrooms.",
        price: "₹259",
        image: "https://images.raasakarts.com/insecure/fit/1000/1000/ce/0/plain/https://rasakart-assets.s3.ap-south-1.amazonaws.com/3fa229/prods/BBIrfQULepacqA8jkktm7OffO7p1ph1MavlZ58TF.jpg@webp",
        category: "Pizza"
      },
      {
        id: 34,
        name: "Paneer Pizza",
        description: "Indian style pizza with paneer cubes and spices.",
        price: "₹269",
        image: "https://tiimg.tistatic.com/fp/1/007/794/hygienically-prepared-mouthwatering-delicious-tasty-frozen-tandoor-paneer-pizza-621.jpg",
        category: "Pizza"
      },
      {
        id: 35,
        name: "Pizza Capricciosa",
        description: "Pizza Capricciosa is a classic, savory Italian pizza topped with tomato sauce, mozzarella cheese, prosciutto (or cooked ham), artichokes, mushrooms, and olives.",
        price: "₹100",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4V1tVNHRIaYv8y6_pP39ujvODSVVtJDhUnZPvM2kFcryJscAQUDzWI14h7zgLVqWBmCJ6FarXdspBlToAGHZwvxIMqktxnMX814Bzpw&s=10",
        category: "Pizza"
      },
      {
        id: 36,
        name: "Detroit-style pizza",
        description: "Detroit-style pizza is a rectangular, thick-crust pizza originating from 1940s Detroit, characterized by a airy, focaccia-like dough, crispy fried edges, and brick cheese.",
        price: "₹200",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh5uFZDnThZWZ2S687KY_D9K-_SjhzsW4HkidEa-dU6FCa97_yAyipSXRXf8rt1bnm1G1yRNqiFXVFLTWH92OdC7fLwhOpxbcUW4v8gk4&s=10",
        category: "Pizza"
      }, {
        id: 37,
        name: "Veg Sandwich",
        description: "Fresh vegetables with butter and green chutney.",
        price: "₹99",
        image: "https://static.vecteezy.com/system/resources/thumbnails/053/699/791/small/simple-sandwich-with-whole-grain-bread-lettuce-tomato-hummus-on-wooden-board-photo.jpg",
        category: "Sandwich"
      },
      {
        id: 38,
        name: "Grilled Sandwich",
        description: "Crispy grilled sandwich with cheese and veggies.",
        price: "₹119",
        image: "https://thumbs.dreamstime.com/b/veg-grilled-sandwich-served-ketchup-isolated-over-rustic-wooden-background-selective-focus-224440470.jpg",
        category: "Sandwich"
      },
      {
        id: 39,
        name: "Cheese Sandwich",
        description: "Loaded with melted cheese and toasted bread.",
        price: "₹129",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn2hu3Fh0pIgy0yqsNByXN8whsc6ui-zDeFg&s",
        category: "Sandwich"
      },
      {
        id: 40,
        name: "Paneer Sandwich",
        description: "Indian style paneer sandwich with spices.",
        price: "₹149",
        image: "https://media.istockphoto.com/id/1085142602/photo/paneer-tikka-sandwich-is-a-popular-indian-version-of-sandwich-using-cottage-cheese-curry-with.jpg?s=612x612&w=0&k=20&c=iB-7uxIUI5hExOAiKcFBbsb-B-rUYu0TfQQNyD0yy78=",
        category: "Sandwich"
      },
      {
        id: 41,
        name: "Chicken Sandwich",
        description: "Juicy chicken filling with mayonnaise.",
        price: "₹169",
        image: "https://img.freepik.com/free-photo/griddled-chicken-sandwich-closeup_1147-505.jpg?semt=ais_hybrid&w=740&q=80",
        category: "Sandwich"
      },
      {
        id: 42,
        name: "Club Sandwich",
        description: "Triple layered sandwich with fresh vegetables and sauces.",
        price: "₹159",
        image: "https://thumbs.dreamstime.com/b/club-sandwich-white-plate-natural-colour-background-417617303.jpg",
        category: "Sandwich"
      },
      {
        id: 43,
        name: "Reuben Sandwich",
        description: "Grilled corned beef, Swiss, sauerkraut, rye",
        price: "₹100",
        image: "https://www.allrecipes.com/thmb/G-xhxjG51mXIRWMpr-VQ6WdEUoo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/47717-reuben-sandwich-ii-mike-phillips-b77c676e6aaf45e280d34e0c668d8f2f.jpeg",
        category: "Sandwich"
      },
      {
        id: 44,
        name: "Club Sandwich",
        description: "A triple-decker sandwich with toasted bread, bacon, chicken, lettuce, tomato.",
        price: "₹200",
        image: "https://www.foodandwine.com/thmb/tM060YA0Fd0UALCmPQ-5gGWyBqA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Classic-Club-Sandwich-FT-RECIPE0523-99327c9c87214026b9419b949ee13a9c.jpg",
        category: "Sandwich"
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