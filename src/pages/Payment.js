 
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./payment.css";

function Payment() {
  const { cart, totalPrice, placeOrder } = useCart();
  const navigate = useNavigate();
  const [method, setMethod] = useState("card");
  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upi, setUpi] = useState("");
  const [message, setMessage] = useState("");
  const deliveryFee = totalPrice > 0 ? 40 : 0;
  const orderTotal = totalPrice + deliveryFee;

  const handlePayment = (e) => {
    e.preventDefault();

    if (method === "card") {
      if (!name || !card || !expiry || !cvv) {
        setMessage("Please fill all card details.");
        return;
      }

      if (!/^\d{16}$/.test(card.replace(/\s/g, ""))) {
        setMessage("Please enter a valid card number.");
        return;
      }

      if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        setMessage("Enter expiry in MM/YY format.");
        return;
      }

      if (!/^\d{3,4}$/.test(cvv)) {
        setMessage("Enter a valid CVV.");
        return;
      }
    }

    if (method === "upi" && !upi.includes("@")) {
      setMessage("Please enter a valid UPI ID.");
      return;
    }

    placeOrder(method, deliveryFee);
    navigate("/myorders", { state: { orderPlaced: true } });
  };

  if (cart.length === 0) {
    return (
      <div className="payment-wrapper">
        <div className="payment-empty">
          <h1>Your cart is empty</h1>
          <p>Add some food before proceeding to checkout.</p>
          <Link to="/menu" className="pay-btn">Browse Menu</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-wrapper">
      <div className="payment-box">

        <div className="payment-form">
          <h1>Payment Details</h1>
          <p>Choose your payment method</p>

          <div className="payment-options">
            <button
              className={method === "card" ? "selected" : ""}
              onClick={() => setMethod("card")}
              type="button"
            >
              💳 Card
            </button>

            <button
              className={method === "upi" ? "selected" : ""}
              onClick={() => setMethod("upi")}
              type="button"
            >
              📱 UPI
            </button>

            <button
              className={method === "cod" ? "selected" : ""}
              onClick={() => setMethod("cod")}
              type="button"
            >
              💵 COD
            </button>
          </div>

          <form onSubmit={handlePayment}>

            {method === "card" && (
              <>
                <label>Cardholder Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <label>Card Number</label>
                <input
                  type="text"
                  placeholder="Enter card number"
                  maxLength="16"
                  value={card}
                  onChange={(e) =>
                    setCard(e.target.value.replace(/\D/g, "").slice(0, 16))
                  }
                />

                <div className="row">
                  <div>
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      maxLength="5"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                    />
                  </div>

                  <div>
                    <label>CVV</label>
                    <input
                      type="password"
                      placeholder="CVV"
                      maxLength="4"
                      value={cvv}
                      onChange={(e) =>
                        setCvv(e.target.value.replace(/\D/g, ""))
                      }
                    />
                  </div>
                </div>
              </>
            )}

            {method === "upi" && (
              <>
                <label>UPI ID</label>
                <input
                  type="text"
                  placeholder="example@upi"
                  value={upi}
                  onChange={(e) => setUpi(e.target.value)}
                />
              </>
            )}

            {method === "cod" && (
              <div className="cod-info">
                You can pay when your order is delivered.
              </div>
            )}

            {message && <p className="message">{message}</p>}

            <button type="submit" className="pay-btn">
              Pay ₹{orderTotal}
            </button>

          </form>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="item" key={item.id}>
              <div>
                <h4>{item.name}</h4>
                <p>Quantity: {item.quantity}</p>
              </div>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div className="price">
            <span>Subtotal</span>
            <span>₹{totalPrice}</span>
          </div>

          <div className="price">
            <span>Delivery</span>
            <span>₹{deliveryFee}</span>
          </div>

          <div className="total">
            <span>Total</span>
            <span>₹{orderTotal}</span>
          </div>

          <p className="secure">
            🔒 Secure Checkout
          </p>
        </div>

      </div>
    </div>
  );
}

export default Payment;
