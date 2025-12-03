import React, { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import "./App.css";
export default function RegisterModal({ onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const handleCreate = (e) => {
    e.preventDefault();
    setError("");
    if (name.trim() === "") {
      setError("Please enter your full name");
      return;
    }
    if (email.trim() === "") {
      setError("Please enter your email address");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email");
      return;
    }
    if (password.trim() === "") {
      setError("Please enter a password");
      return;
    }
    if (confirm.trim() === "") {
      setError("Please confirm your password");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    if (phone.trim() === "") {
      setError("Please enter your phone number");
      return;
    }
    alert("Account created successfully!");
    onClose();
  };
  return (
    <div
      className="modal-overlay"
      onMouseDown={(e) => {
        if (e.target.classList.contains("modal-overlay")) onClose();
      }}
    >
      <div className="modal-card">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-head">REGISTER NEW ACCOUNT</div>
        <form className="reg-form" onSubmit={handleCreate}>
          <div className="input-row">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="input-row">
            <FaUser className="icon" />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="input-row">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="input-row">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>
          <div className="input-row">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          {error && <div className="reg-error">{error}</div>}
          <button className="btn-create" type="submit">
            CREATE ACCOUNT
          </button>
        </form>
      </div>
    </div>
  );
}