import React, { useState } from "react";

function ManageUsers({ users, onUsersChange }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setEmail("");
    setPassword("");
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (
      users.some(
        (user) =>
          user.id !== editingId &&
          user.email?.toLowerCase() === normalizedEmail
      )
    ) {
      setMessage("A user with this email already exists.");
      return;
    }

    if (password && password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    if (editingId === null && !password) {
      setMessage("Enter a password for the new user.");
      return;
    }

    if (editingId === null) {
      onUsersChange((previousUsers) => [
        ...previousUsers,
        {
          id: Date.now(),
          name: name.trim(),
          email: normalizedEmail,
          password,
        },
      ]);
    } else {
      onUsersChange((previousUsers) =>
        previousUsers.map((user) =>
          user.id === editingId
            ? {
                ...user,
                name: name.trim(),
                email: normalizedEmail,
                ...(password ? { password } : {}),
              }
            : user
        )
      );
    }

    resetForm();
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setName(user.name || "");
    setEmail(user.email || "");
    setPassword("");
    setMessage("");
  };

  const handleDelete = (userId) => {
    if (window.confirm("Delete this user?")) {
      onUsersChange((previousUsers) =>
        previousUsers.filter((user) => user.id !== userId)
      );
      if (editingId === userId) {
        resetForm();
      }
    }
  };

  return (
    <section className="admin-panel manage-users">
      <h2>{editingId === null ? "Add User" : "Edit User"}</h2>

      <form className="user-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <input
          type="password"
          placeholder={editingId === null ? "Password" : "New password (optional)"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength="8"
          required={editingId === null}
        />
        <button type="submit">
          {editingId === null ? "Add User" : "Save Changes"}
        </button>
        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {message && <p className="user-form-message" role="alert">{message}</p>}

      <h2>Registered Users</h2>

      {users.length === 0 ? (
        <p>No users available.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td className="user-actions">
                    <button type="button" onClick={() => handleEdit(user)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="delete-user-btn"
                      onClick={() => handleDelete(user.id)}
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

export default ManageUsers;
