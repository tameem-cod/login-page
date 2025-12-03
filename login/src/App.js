import React, { useState } from "react";
import {
  FaUser,
  FaLock,
  FaGoogle,
  FaFacebookF,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import "./App.css";
import RegisterModal from "./RegisterModal"; 
function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setError("");
    alert(`Logging in with ${email}`);
  };
  return (
    <div className="container">
      <div className="sub-container">

        <div className="left">
          <h1>Hello, Please login!</h1>
        </div>
        
        <div className="right">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-box">
              <FaUser className="icon" />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="input-box">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="error">{error}</p>}
            <button type="submit" className="login-btn">Login</button>
            <p className="text">(register if there is no account)</p>

            <button
              type="button"
              className="register-btn"
              onClick={() => setShowRegister(true)}
            >
              Register
            </button>
            <p className="text">or login with</p>
            <div className="social-row">
              <button className="social"><FaGoogle /></button>
              <button className="social"><FaFacebookF /></button>
              <button className="social"><FaGithub /></button>
              <button className="social"><FaLinkedin /></button>
            </div>
          </form>
        </div>
      </div>

      {showRegister && (
        <RegisterModal onClose={() => setShowRegister(false)} />
      )}
    </div>
  );
}
export default App;