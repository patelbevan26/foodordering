import React from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./track.css";

const trackingSteps = [
  {
    title: "Order Placed",
    description: "Your order has been received.",
    icon: "🛒",
  },
  {
    title: "Order Confirmed",
    description: "The restaurant has confirmed your order.",
    icon: "✓",
  },
  {
    title: "Processing",
    description: "Your food is being prepared.",
    icon: "📦",
  },
  {
    title: "Shipped",
    description: "Your order is on its way.",
    icon: "🚚",
  },
  {
    title: "Out for Delivery",
    description: "The delivery partner is nearby.",
    icon: "🏠",
  },
  {
    title: "Delivered",
    description: "Enjoy your meal!",
    icon: "🎉",
  },
];

const statusOrder = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

function Track() {
  const { orderId } = useParams();
  const { orders } = useCart();
  const order = orderId
    ? orders.find((savedOrder) => String(savedOrder.id) === orderId)
    : orders[0];

  const formatDate = (date) =>
    new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(date));

  if (!order) {
    return (
      <main className="track-container">
        <section className="track-card track-not-found">
          <h2>Order not found</h2>
          <p>Choose an order from My Orders to view its tracking details.</p>
          <Link to="/myorders" className="track-back-link">
            Go to My Orders
          </Link>
        </section>
      </main>
    );
  }

  const cancelled = order.status === "Cancelled";
  const currentIndex = statusOrder.indexOf(order.status);
  const itemSummary = order.items
    .map((item) => `${item.name} × ${item.quantity}`)
    .join(", ");

  return (
    <main className="track-container">
      <div className="track-header">
        <h2>Track Your Order</h2>
        <p>Follow your order delivery status.</p>
      </div>

      <section className="track-card">
        <div className="track-info">
          <div>
            <span>Order ID</span>
            <h3>#{String(order.id).slice(-8)}</h3>
          </div>
          <div>
            <span>Items</span>
            <h3>{itemSummary}</h3>
          </div>
          <div>
            <span>Amount</span>
            <h3>₹{order.total.toLocaleString("en-IN")}</h3>
          </div>
          <div>
            <span>Order Date</span>
            <h3>{formatDate(order.date)}</h3>
          </div>
        </div>

        <div className="delivery-box">
          <h3>Current Status</h3>
          <h2>{order.status}</h2>
        </div>

        <h3 className="timeline-heading">Order Tracking</h3>

        {cancelled ? (
          <div className="cancelled-message">
            <h3>Order Cancelled</h3>
            <p>This order has been cancelled and will not be delivered.</p>
          </div>
        ) : (
          <div className="timeline">
            {trackingSteps.map((step, index) => {
              const completed = index < currentIndex;
              const current = index === currentIndex;
              const className = completed
                ? "completed"
                : current
                  ? "current"
                  : "upcoming";

              return (
                <div
                  className={`timeline-item ${className}`}
                  key={step.title}
                >
                  <div className="timeline-icon">
                    {completed ? "✓" : step.icon}
                  </div>
                  <div className="timeline-content">
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                    {current && (
                      <span className="current-label">Current Status</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <Link to="/myorders" className="track-back-link">
          ← Back to My Orders
        </Link>
      </section>
    </main>
  );
}

export default Track;
