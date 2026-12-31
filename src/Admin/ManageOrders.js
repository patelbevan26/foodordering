import React from "react";

function ManageOrders({ orders, onStatusChange, onDelete }) {
  return (
    <section className="admin-panel manage-orders">
      <h2>Customer Orders</h2>

      {orders.length === 0 ? (
        <p>No orders available.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customer || "Customer"}</td>
                  <td>₹{Number(order.total ?? order.amount ?? 0)}</td>
                  <td>
                    <select
                      value={order.status || "Pending"}
                      onChange={(event) =>
                        onStatusChange(order.id, event.target.value)
                      }
                    >
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="delete-order-btn"
                      onClick={() => {
                        if (window.confirm("Delete this order?")) {
                          onDelete(order.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ManageOrders;
