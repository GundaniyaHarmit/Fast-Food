import React from "react";
import { Link } from "react-router-dom";

const Home = () => {

  const foods = [
    {
      id: 1,
      name: "Pizza",
      price: "₹199",
      image: "https://img.freepik.com/free-photo/pizza-pizza-filled-with-tomatoes-salami-olives_140725-1200.jpg?semt=ais_rp_progressive&w=740&q=80"
    },
    {
      id: 2,
      name: "Burger",
      price: "₹149",
      image: "https://img.freepik.com/free-photo/front-view-burger-stand_141793-15542.jpg"
    },
    {
      id: 3,
      name: "French Fries",
      price: "₹99",
      image: "https://www.awesomecuisine.com/wp-content/uploads/2009/05/french-fries.jpg"
    },
    {
      id: 4,
      name: "Sandwich",
      price: "₹129",
      image: "https://www.southernliving.com/thmb/UW4kKKL-_M3WgP7pkL6Pb6lwcgM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Ham_Sandwich_011-1-49227336bc074513aaf8fdbde440eafe.jpg"
    }
  ];

  return (
    <>

      {/* Hero Section */}
      <section className="bg-dark text-white text-center p-5 rounded-3">
        <div className="container">
          <h1 className="display-4 fw-bold">Delicious Fast Food</h1>
          <p className="lead">Fresh, Hot & Delivered Fast</p>
          <Link className="btn btn-warning btn-lg mt-3" to="/menu"> Order Now </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="mb-4">Our Categories</h2>
          <div className="row">
            <div className="col-md-3">
              <div className="card shadow">
                <div className="card-body text-center">
                  🍕
                  <Link className="text-decoration-none text-dark" to="/pizzamenu">
                    <h5 className="mt-2">Pizza</h5>
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow">
                <div className="card-body">
                  🍔
                  <Link className="text-decoration-none text-dark" to="/Burgermenu">
                    <h5 className="mt-2">Burger</h5>
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow">
                <div className="card-body">
                  🍟
                  <Link className="text-decoration-none text-dark" to="/FriesMenu">
                    <h5 className="mt-2">Fries</h5>
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow">
                <div className="card-body">
                  🥪
                  <Link className="text-decoration-none text-dark" to="/SandwichMenu">
                    <h5 className="mt-2">Sandwich</h5>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Popular Food */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-4">Popular Foods</h2>
          <div className="row">
            {foods.map((food) => (
              <div className="col-md-3 mb-4" key={food.id}>
                <div className="card h-100 shadow">
                  <img src={food.image} className="card-img-top" alt={food.name} style={{ height: "200px", objectFit: "cover" }} />
                  <div className="card-body text-center">
                    <h5>{food.name}</h5>
                    <p className="text-danger fw-bold">{food.price}</p>
                    <Link to="/menu" className="btn btn-primary"> View More items</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Reviews */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="mb-4">Customer Reviews</h2>
          <div className="row">
            <div className="col-md-4">
              <div className="card p-3 shadow">
                ⭐⭐⭐⭐⭐
                <p>"Best burger I ever had!"</p>
                <h6>- Rahul</h6>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow">
                ⭐⭐⭐⭐⭐
                <p>"Fast delivery and tasty pizza."</p>
                <h6>- Priya</h6>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow">
                ⭐⭐⭐⭐⭐
                <p>"Amazing fries and sandwiches."</p>
                <h6>- Amit</h6>
              </div>
            </div>
            <div className="container">
              <Link className="btn btn-dark mt-3" to="/CustomerReviews"> Reviews</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-warning text-center p-5">
        <div className="container">
          <h2>Order Your Favorite Food Now</h2>
          <Link className="btn btn-dark mt-3" to="/menu"> View Menu </Link>
        </div>
      </section>
    </>
  );
};

export default Home;