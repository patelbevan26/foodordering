import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function FoodCard({ food }) {

  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleOrder = () => {
    addToCart(food);
    navigate("/cart");
  };

  return (
    <div className="food-card">

      <img src={food.image} alt={food.name} />

      <h2>{food.name}</h2>

      <p>₹{food.price}</p>

      <button onClick={handleOrder}>
        Order Now
      </button>

    </div>
  );
}

export default FoodCard;