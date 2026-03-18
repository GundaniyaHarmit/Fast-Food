import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from './pages/Home';
import Content from './pages/Contact';
import About from './pages/About';
import Menu from './pages/Menu';
import PizzaMenu from './foode/PizzaMenu';
import BurgerMenu from './foode/BurgerMenu';
import FriesMenu from './foode/FriesMenu';
import SandwichMenu from './foode/SandwichMenu';
import CustomerReviews from './pages/CustomerReviews';
import Cart from './pages/Cart';
import PaymentForm from './pages/PaymentForm';
import Auth from './pages/Auth';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Admin from './pages/Admin';

function App() {
  return (
    <>
      <Router>
        <Header />
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Content />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/pizzamenu" element={<PizzaMenu />} />
            <Route path="/burgermenu" element={<BurgerMenu />} />
            <Route path="/friesmenu" element={<FriesMenu />} />
            <Route path="/sandwichMenu" element={<SandwichMenu />} />
            <Route path="/customerreviews" element={<CustomerReviews />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/paymentform" element={<PaymentForm />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </>
  );
}

export default App;
