import { Link } from "react-router-dom";
import React from "react";
import { useCart } from "../context/CartContext";
import "./home.css";
import restaurantBanner from "../assets/restaurant-banner.jpg";
import restaurantItalian from "../assets/restaurant-italian.jpg";

const categories = [
  { name: "Pizza", icon: "🍕" },
  { name: "Burger", icon: "🍔" },
  { name: "Biryani", icon: "🍛" },
  { name: "Sandwich", icon: "🥪" },
  { name: "Desserts", icon: "🍰" },
  { name: "Drinks", icon: "🥤" }
];

function Home() {
  const { foods, addToCart } = useCart();
  const popularFoods = foods.slice(0, 4);

  const handleOrderNow = (food) => {
    addToCart(food);
  };

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            Delicious Food, Delivered Fast!
          </span>

          <h1>
            Enjoy Your Favourite
            <span> Food Anytime</span>
          </h1>

          <p>
            Discover delicious meals from the best restaurants
            near you. Order online and get food delivered
            straight to your doorstep.
          </p>

          <div className="hero-buttons">
            <a href="#popular-food" className="order-btn">
              Order Now →
            </a>

            <a href="#categories" className="explore-btn">
              Explore Menu
            </a>
          </div>

          <div className="hero-info">
            <div>
              <h3>500+</h3>
              <p>Food Items</p>
            </div>

            <div>
              <h3>200+</h3>
              <p>Restaurants</p>
            </div>

            <div>
              <h3>10K+</h3>
              <p>Happy Customers</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={restaurantBanner}
            alt="Delicious food platter"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="category-section" id="categories">
        <div className="section-heading">
          <div>
            <span>OUR CATEGORIES</span>
            <h2>Explore Food Categories</h2>
          </div>
        </div>

        <div className="category-grid">
          {categories.map((item, index) => (
            <div className="category-card" key={index}>
              <div className="category-icon">
                {item.icon}
              </div>
              <h3>{item.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Food */}
      <section className="popular-section" id="popular-food">
        <div className="section-heading">
          <div>
            <span>OUR POPULAR FOOD</span>
            <h2>Most Popular Dishes</h2>
          </div>

          <a href="/menu" className="view-all">
            View All →
          </a>
        </div>

        <div className="food-grid">
          {popularFoods.map((food) => (
            <div className="food-card" key={food.id}>

              <div className="food-image">
                <Link to={`/food/${food.id}`} aria-label={`View ${food.name} details`}>
                  <img src={food.image} alt={food.name} />
                </Link>
                <span className="food-rating">
                  ⭐ {food.rating || "New"}
                </span>
              </div>

              <div className="food-details">
                <h3>{food.name}</h3>

                <div className="food-bottom">
                  <h4>₹{food.price}</h4>
                  <button
                    className="order-now-btn"
                    aria-label={`Order ${food.name}`}
                    onClick={() => handleOrderNow(food)}
                  >
                    Add To Cart
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section className="offer-section">
        <div className="offer-content">
          <span>LIMITED TIME OFFER</span>

          <h2>
            Get 30% OFF On
            Your First Order!
          </h2>

          <p>
            Enjoy delicious meals at amazing prices.
            Order your favourite food today.
          </p>

          <a href="/menu" className="offer-btn">
            Order Now →
          </a>
        </div>

        <div className="offer-image">
          <img
            src={restaurantItalian}
            alt="Special pizza offer"
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="section-heading">
          <div>
            <span>WHY CHOOSE US</span>
            <h2>We Make Food Ordering Easy</h2>
          </div>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <span>🚴</span>
            <h3>Fast Delivery</h3>
            <p>Get your favourite meals delivered quickly.</p>
          </div>

          <div className="why-card">
            <span>🥗</span>
            <h3>Fresh Food</h3>
            <p>Enjoy fresh and delicious food every day.</p>
          </div>

          <div className="why-card">
            <span>💳</span>
            <h3>Easy Payment</h3>
            <p>Simple and convenient payment options.</p>
          </div>

          <div className="why-card">
            <span>⭐</span>
            <h3>Best Quality</h3>
            <p>Quality meals from trusted restaurants.</p>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="review-section">
        <div className="section-heading">
          <div>
            <span>TESTIMONIALS</span>
            <h2>What Our Customers Say</h2>
          </div>
        </div>

        <div className="review-grid">
          <div className="review-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>
              Amazing food quality and quick delivery.
              I really enjoyed ordering from Foodies!
            </p>
            <h3>Rahul Patel</h3>
            <span>Customer</span>
          </div>

          <div className="review-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>
              Great variety of food and very easy
              ordering experience.
            </p>
            <h3>Priya Shah</h3>
            <span>Customer</span>
          </div>

          <div className="review-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>
              Delicious meals at affordable prices.
              Highly recommended!
            </p>
            <h3>Amit Desai</h3>
            <span>Customer</span>
          </div>
        </div>
      </section>
    </div>

  );
}

export default Home;
