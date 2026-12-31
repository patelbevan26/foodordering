
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const [loginType, setLoginType] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const openAdminLogin = () => {
    navigate("/admin");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      if (!Array.isArray(users)) {
        throw new TypeError("Saved users data must be an array.");
      }

      const user = users.find(
        (savedUser) =>
          savedUser.email?.toLowerCase() === email.trim().toLowerCase() &&
          savedUser.password === password
      );

      if (!user) {
        setMessage("Invalid email or password.");
        return;
      }

      localStorage.setItem(
        "foodies-current-user",
        JSON.stringify({ id: user.id, name: user.name, email: user.email })
      );
      setMessage("");
      navigate("/menu");
    } catch (error) {
      console.error("Unable to log in.", error);
      setMessage("Unable to read account data from this browser.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🍔 Foodies</h1>

        {loginType === null ? (
          <>
            <h2>Choose Login Type</h2>
            <p>Select the account you want to access</p>

            <div className="login-options">
              <button
                type="button"
                className="login-option"
                onClick={() => setLoginType("client")}
              >
                <span className="login-option-icon">🧑</span>
                <strong>Client Login</strong>
                <small>Order and explore food</small>
              </button>

              <button
                type="button"
                className="login-option admin-option"
                onClick={openAdminLogin}
              >
                <span className="login-option-icon">🛡️</span>
                <strong>Admin Login</strong>
                <small>Manage the food platform</small>
              </button>
            </div>
          </>
        ) : (
          <>
            <h2>Client Login</h2>
            <p>Login to order your favourite food</p>

            <button
              type="button"
              className="back-to-options"
              onClick={() => setLoginType(null)}
            >
              ← Choose another login
            </button>

            <form onSubmit={handleLogin}>
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Password</label>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="show-password">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />
                <span>Show Password</span>
              </div>

              <button type="submit">Client Login</button>
            </form>

            {message && <p role="alert">{message}</p>}

            <p className="signup-text">
              Don't have an account?
              <Link to="/signup"> Sign Up</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
