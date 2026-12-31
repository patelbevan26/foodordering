import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./fooddetails.css";

function FoodDetails() {
  const { id } = useParams();
  const { foods, addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const food = foods.find((item) => item.id === Number(id));

  const handleAddToCart = (event) => {
    event.preventDefault();
    addToCart(food, quantity);
  };

  if (!food) {
    return (
      <div className="food-not-found">
        <h2>Food Not Found 😕</h2>
        <Link to="/menu">Back To Menu</Link>
      </div>
    );
  }

  return (
    <section className="food-details-page">

      <div className="details-banner">
        <h1>Food Details</h1>
        <p>Home / Menu / {food.name}</p>
      </div>

      <div className="details-container">

        <div className="details-image">
          <img src={food.image} alt={food.name} />
        </div>

        <div className="details-content">

          <span className="details-category">
            {food.category}
          </span>

          <h1>{food.name}</h1>

          {food.rating && (
            <div className="details-rating">⭐ {food.rating} / 5</div>
          )}

          <h2 className="details-price">
            ₹{food.price}
          </h2>

          <p className="details-description">
            {food.description || `${food.name} freshly prepared for you.`}
          </p>

          <div className="ingredients">
            <h3>Ingredients</h3>
            <p>{food.ingredients || "Please ask our team for ingredient information."}</p>
          </div>

          <form className="details-buttons" onSubmit={handleAddToCart}>
            <div className="quantity-selector">
              <span>Quantity</span>
              <span className="quantity-controls">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                >
                  −
                </button>
                <span className="quantity-value" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((current) => current + 1)}
                >
                  +
                </button>
              </span>
            </div>
            <button
              type="submit"
              className="details-cart-btn"
            >
              Add To Cart 🛒
            </button>

            <Link to="/menu" className="back-menu-btn">
              ← Back To Menu
            </Link>

          </form>

        </div>

      </div>

    </section>
  );
}

export default FoodDetails;