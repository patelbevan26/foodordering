import { Link } from "react-router-dom";
import  "./restaurants.css";
import restaurantPalace from "../assets/restaurant-palace.jpg";
import restaurantPizza from "../assets/restaurant-pizza.jpg";
import restaurantBurger from "../assets/restaurant-burger.jpg";
import restaurantItalian from "../assets/restaurant-italian.jpg";
import restaurantSpicy from "../assets/restaurant-spicy.jpg";
import restaurantGarden from "../assets/restaurant-garden.jpg";

function Restaurant() {

  const restaurants = [
    {
      name: "The Food Palace",
      category: "Indian Food",
      rating: "4.8",
      time: "25-30 min",
      price: "₹200 for two",
      image: restaurantPalace
    },
    {
      name: "Pizza House",
      category: "Pizza & Italian",
      rating: "4.6",
      time: "20-25 min",
      price: "₹350 for two",
      image: restaurantPizza
    },
    {
      name: "Burger King",
      category: "Burger & Fast Food",
      rating: "4.5",
      time: "15-20 min",
      price: "₹250 for two",
      image: restaurantBurger
    },
    {
      name: "Italian Kitchen",
      category: "Pasta & Italian",
      rating: "4.7",
      time: "30-35 min",
      price: "₹400 for two",
      image: restaurantItalian
    },
    {
      name: "Spicy Restaurant",
      category: "Indian & Chinese",
      rating: "4.4",
      time: "25-30 min",
      price: "₹300 for two",
      image: restaurantSpicy
    },
    {
      name: "Green Garden Cafe",
      category: "Healthy Food",
      rating: "4.6",
      time: "20-25 min",
      price: "₹280 for two",
      image: restaurantGarden
    }
  ];

  return (
    <section className="restaurant-page">

      {/* Banner */}

      <div className="restaurant-banner">
        <h1>Our Restaurants</h1>
        <p>Home / Restaurants</p>
      </div>

      {/* Restaurant Section */}

      <div className="container restaurant-container">

        <div className="section-title">
          <span>Discover Restaurants</span>
          <h2>Popular Restaurants</h2>
          <p>Explore the best restaurants and enjoy delicious food.</p>
        </div>

        <div className="restaurant-grid">

          {restaurants.map((restaurant, index) => (

            <div className="restaurant-card" key={index}>

              <div className="restaurant-image">
                <img
                  src={restaurant.image}
                  alt={`${restaurant.name} restaurant`}
                  loading="lazy"
                />

                <span className="restaurant-tag">
                  Popular
                </span>
              </div>

              <div className="restaurant-info">

                <h3>{restaurant.name}</h3>

                <p className="restaurant-category">
                  {restaurant.category}
                </p>

                <div className="restaurant-details">
                  <span>⭐ {restaurant.rating}</span>
                  <span>🕒 {restaurant.time}</span>
                </div>

                <div className="restaurant-bottom">
                  <h4>{restaurant.price}</h4>

                  <Link to="/menu" className="restaurant-btn">
                    View Menu
                  </Link>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Restaurant;