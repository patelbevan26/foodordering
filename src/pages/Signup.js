import { useState } from "react";
import { Link } from "react-router-dom";
import "./signup.css";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSignup = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim().toLowerCase();
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match. Please check and try again.");
      return;
    }

    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      if (!Array.isArray(users)) {
        throw new TypeError("Saved users data must be an array.");
      }

      if (users.some((user) => user.email?.toLowerCase() === email)) {
        setMessage("An account with this email already exists.");
        return;
      }

      const user = {
        id: Date.now(),
        name,
        email,
        password,
      };
      localStorage.setItem("users", JSON.stringify([...users, user]));
      setMessage("Account created. You can now log in.");
    } catch (error) {
      console.error("Unable to create account.", error);
      setMessage("Unable to save your account in this browser.");
    }
  };

  return (
    <main className="signup-container">
      <section className="signup-box">
        <h1>🍔 Foodies</h1>
        <h2>Create Your Account</h2>
        <p>Sign up to order your favourite food</p>

        <form onSubmit={handleSignup}>
          <label htmlFor="signup-name">Full Name</label>
          <input
            id="signup-name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            autoComplete="name"
            required
          />

          <label htmlFor="signup-email">Email Address</label>
          <input
            id="signup-email"
            name="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />

          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            autoComplete="new-password"
            minLength="8"
            required
          />

          <label htmlFor="signup-confirm-password">Confirm Password</label>
          <input
            id="signup-confirm-password"
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            placeholder="Confirm your password"
            autoComplete="new-password"
            minLength="8"
            required
          />

          <label className="signup-show-password">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword((visible) => !visible)}
            />
            <span>Show Password</span>
          </label>

          <button type="submit">Create Account</button>
        </form>

        <p className="signup-message" role="status" aria-live="polite">
          {message}
        </p>

        <p className="signup-login-text">
          Already have an account?
          <Link to="/login"> Log In</Link>
        </p>
      </section>
    </main>
  );
}

export default Signup;
