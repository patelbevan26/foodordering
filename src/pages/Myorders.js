import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./myorders.css";

function Myorders() {
  const { orders, cancelOrder } = useCart();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const filteredOrders = orders.filter((order) => {
    const orderItems = order.items.map((item) => item.name).join(" ");
    const matchesSearch = `${order.id} ${orderItems}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const selectedOrder = orders.find((order) => order.id === selectedOrderId);
  const deliveredCount = orders.filter(
    (order) => order.status === "Delivered"
  ).length;
  const activeCount = orders.filter(
    (order) =>
      order.status === "Confirmed" ||
      order.status === "Pending" ||
      order.status === "Processing"
  ).length;
  const totalSpent = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + order.total, 0);

  const formatDate = (date) =>
    new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(date));

  const handleCancel = (orderId) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      cancelOrder(orderId);
      setSelectedOrderId(null);
    }
  };

  return (
    <main className="my-orders">
      <header className="orders-header">
        <div>
          <h2>My Orders</h2>
          <p>Track and manage your Foodies orders.</p>
        </div>
        <div className="orders-header-actions">
          {orders.length > 0 && (
            <Link
              to={`/track/${orders[0].id}`}
              className="track-order-btn track-latest-btn"
            >
              Track Latest Order
            </Link>
          )}
          <Link to="/menu" className="shop-btn">
            Continue Shopping
          </Link>
        </div>
      </header>

      {location.state?.orderPlaced && (
        <p className="order-success" role="status">
          Your order was placed successfully.
        </p>
      )}

      <section className="order-cards" aria-label="Order summary">
        <article className="order-card">
          <h4>Total Orders</h4>
          <h2>{orders.length}</h2>
        </article>
        <article className="order-card">
          <h4>In Progress</h4>
          <h2>{activeCount}</h2>
        </article>
        <article className="order-card">
          <h4>Total Spent</h4>
          <h2>₹{totalSpent.toLocaleString("en-IN")}</h2>
          <p>{deliveredCount} delivered</p>
        </article>
      </section>

      <section aria-label="Orders">
        <div className="order-controls">
          <input
            type="search"
            aria-label="Search orders"
            placeholder="Search by order number or food..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            aria-label="Filter orders by status"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Orders</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div className="orders-table-box">
          {filteredOrders.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Items</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>#{String(order.id).slice(-8)}</td>
                    <td>
                      {order.items
                        .map((item) => `${item.name} × ${item.quantity}`)
                        .join(", ")}
                    </td>
                    <td>₹{order.total.toLocaleString("en-IN")}</td>
                    <td>{formatDate(order.date)}</td>
                    <td>
                      <span className={`status ${order.status}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="view-btn"
                        onClick={() =>
                          setSelectedOrderId(
                            selectedOrderId === order.id ? null : order.id
                          )
                        }
                      >
                        {selectedOrderId === order.id ? "Hide" : "View"}
                      </button>
                      <Link
                        to={`/track/${order.id}`}
                        className="track-order-btn"
                      >
                        Track Order
                      </Link>
                      {order.status === "Confirmed" && (
                        <button
                          type="button"
                          className="cancel-btn"
                          onClick={() => handleCancel(order.id)}
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-orders">
              <span aria-hidden="true">🧾</span>
              <h3>{orders.length === 0 ? "No orders yet" : "No matching orders"}</h3>
              <p>
                {orders.length === 0
                  ? "Your completed orders will appear here."
                  : "Try changing your search or status filter."}
              </p>
              {orders.length === 0 && (
                <Link to="/menu" className="shop-btn">
                  Explore the Menu
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {selectedOrder && (
        <section className="order-detail-card" aria-live="polite">
          <div className="order-detail-heading">
            <div>
              <h3>Order #{String(selectedOrder.id).slice(-8)}</h3>
              <p>Placed on {formatDate(selectedOrder.date)}</p>
            </div>
            <button
              type="button"
              className="order-detail-close"
              onClick={() => setSelectedOrderId(null)}
              aria-label="Close order details"
            >
              ×
            </button>
          </div>
          {selectedOrder.items.map((item, index) => (
            <div className="order-detail-item" key={`${item.id}-${index}`}>
              <span>{item.name} × {item.quantity}</span>
              <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
            </div>
          ))}
          <div className="order-detail-total">
            <span>Order total (including delivery)</span>
            <strong>₹{selectedOrder.total.toLocaleString("en-IN")}</strong>
          </div>
        </section>
      )}
    </main>
  );
}

export default Myorders;
