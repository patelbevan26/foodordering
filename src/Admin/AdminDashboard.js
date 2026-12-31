
import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ManageFoods from "./ManageFoods";
import ManageOrders from "./ManageOrders";
import ManageUsers from "./ManageUsers";
import "./admindashboard.css";
import "./managefoods.css";
import "./manageorders.css";
import "./manageusers.css";

const getOrderTime = (order) => {
  const timestamp = Date.parse(order.date || "");
  return Number.isNaN(timestamp) ? Number(order.id) || 0 : timestamp;
};

function AdminDashboard() {
  const navigate = useNavigate();

  const isLoggedIn =
    localStorage.getItem("adminLoggedIn") === "true";
  const {
    foods,
    setFoods,
    orders,
    updateOrderStatus,
    deleteOrder,
  } = useCart();

  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });

  const [activePage, setActivePage] = useState("dashboard");
  useEffect(() => {
    try {
      localStorage.setItem("users", JSON.stringify(users));
    } catch (error) {
      console.error("Unable to save users.", error);
    }
  }, [users]);

  const recentOrders = [...orders]
    .sort((first, second) => getOrderTime(second) - getOrderTime(first))
    .slice(0, 5);

  if (!isLoggedIn) {
    return <Navigate to="/admin" replace />;
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminEmail");
    navigate("/admin");
  };

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2>🍔 Food Admin</h2>

        <button onClick={() => setActivePage("dashboard")}>
          🏠 Dashboard
        </button>

        <button onClick={() => setActivePage("foods")}>
          🍔 Manage Foods
        </button>

        <button onClick={() => setActivePage("orders")}>
          📦 Manage Orders
        </button>

        <button onClick={() => setActivePage("users")}>
          👥 Manage Users
        </button>

        <button
          className="admin-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        <header className="admin-header">
          <h1>
            {activePage === "dashboard"
              ? "Admin Dashboard"
              : activePage === "foods"
              ? "Manage Foods"
              : activePage === "orders"
              ? "Manage Orders"
              : "Manage Users"}
          </h1>

          <p>
            Welcome, {localStorage.getItem("adminEmail")}
          </p>
        </header>

        {/* Dashboard */}
        {activePage === "dashboard" && (
          <>
            <div className="admin-stats">

              <div className="stat-card">
                <h3>🍔 Total Foods</h3>
                <h2>{foods.length}</h2>
              </div>

              <div className="stat-card">
                <h3>📦 Total Orders</h3>
                <h2>{orders.length}</h2>
              </div>

              <div className="stat-card">
                <h3>👥 Total Users</h3>
                <h2>{users.length}</h2>
              </div>

              <div className="stat-card">
                <h3>💰 Revenue</h3>
                <h2>
                  ₹{orders
                    .filter((o) => o.status === "Delivered")
                    .reduce(
                      (sum, o) => sum + Number(o.total ?? o.amount ?? 0),
                      0
                    )}
                </h2>
              </div>

            </div>

            <div className="admin-panel">
              <h2>Welcome to Food Admin Panel 👋</h2>
              <p>
                Manage your food items, customer orders and users
                from one place.
              </p>
            </div>

            <div className="admin-panel">
              <div className="recent-orders-heading">
                <h2>Recent Orders</h2>
                <button
                  type="button"
                  className="recent-orders-link"
                  onClick={() => setActivePage("orders")}
                >
                  View all orders
                </button>
              </div>

              {recentOrders.length === 0 ? (
                <p>No orders available.</p>
              ) : (
                <div className="table-wrapper">
                  <table className="recent-orders-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => {
                        const orderDate = new Date(order.date);
                        const formattedDate = Number.isNaN(orderDate.getTime())
                          ? "—"
                          : new Intl.DateTimeFormat("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }).format(orderDate);

                        return (
                          <tr key={order.id}>
                            <td>#{order.id}</td>
                            <td>{order.customer || "Customer"}</td>
                            <td>
                              {Array.isArray(order.items)
                                ? order.items
                                    .map((item) => `${item.name} × ${item.quantity}`)
                                    .join(", ") || "—"
                                : "—"}
                            </td>
                            <td>₹{Number(order.total ?? order.amount ?? 0)}</td>
                            <td>{formattedDate}</td>
                            <td>{order.status || "Pending"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {activePage === "foods" && (
          <ManageFoods foods={foods} setFoods={setFoods} />
        )}

        {activePage === "orders" && (
          <ManageOrders
            orders={orders}
            onStatusChange={updateOrderStatus}
            onDelete={deleteOrder}
          />
        )}

        {activePage === "users" && (
          <ManageUsers users={users} onUsersChange={setUsers} />
        )}

      </main>
    </div>
  );
}

export default AdminDashboard;
