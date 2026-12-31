import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import "./cart.css";
function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice,
  } = useCart();

  return (
    <div className="cart-page">

      <h1>My Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <Link to="/menu" className="checkout-btn">
            Browse Menu
          </Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>

              <Link to={`/food/${item.id}`}>
                <img src={item.image} alt={item.name} />
              </Link>

              <div className="cart-details">
                <Link to={`/food/${item.id}`} className="cart-item-name">
                  <h3>{item.name}</h3>
                </Link>
                <p>₹{item.price}</p>

                <div className="quantity">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => decreaseQty(item.id)}
                    >
                    -
                  </button>

                  <span>{item.quantity}</span>

                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => increaseQty(item.id)}
                    >
                    +
                  </button>
                </div>

                <button
                    type="button"
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>

                <h4 className="subtotal">
                  Subtotal: ₹{item.price * item.quantity}
                </h4>
              </div>

            </div>
          ))}

          <div className="cart-summary">
            <h2>
              <span>Total</span>
              <strong>₹{totalPrice}</strong>
            </h2>
            <p>Delicious choices, ready for checkout.</p>
            <Link to="/payment" className="checkout-btn">
              Proceed to Checkout <span aria-hidden="true">→</span>
            </Link>
          </div>
        </>
      )}

    </div>
  );
}

export default Cart;