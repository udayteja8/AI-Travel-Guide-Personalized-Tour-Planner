import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup({ setUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        form
      );
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);

      // Show success toast
      setMessage("Signup Successful!");
      setTimeout(() => setMessage(""), 3000); 

      navigate("/"); 
    } catch (err) {
      setError(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div 
      className="container d-flex justify-content-center align-items-center"
      style={{ 
        height: "calc(100vh - 80px)",
        marginTop: "0px", 
        padding: "0px" 
      }}
    >
      {/* Toast */}
      <div
        className={`position-fixed top-0 end-0 m-3 rounded shadow ${message ? "" : "d-none"}`}
        style={{
          backgroundColor: "#06e05dff",
          padding: "10px 20px",
          minWidth: "150px",
          maxWidth: "250px",
          fontSize: "0.9rem",
          zIndex: 9999,
          borderRadius: "8px",
        }}
      >
        {message}
      </div>

      <div 
        className="card shadow-lg border-0"
        style={{ 
          width: "100%", 
          maxWidth: "400px", 
          borderRadius: "20px",
          background: "linear-gradient(145deg, #ffffff, #f8f9fa)",
          border: "none"
        }}
      >
        <div className="card-body p-5">
          {/* Globetrek Header */}
          <div className="text-center mb-4">
            <div className="d-flex justify-content-center align-items-center mb-3">
              <h2 
                className="fw-bold mb-0" 
                style={{ color: "#0d6efd", fontSize: "28px", letterSpacing: "0.5px" }}
              >
                <i className="bi bi-globe-americas me-2" style={{ color: "#007bff" }}></i>
                Globetrek
              </h2>
            </div>
            <p className="text-muted">Create your account to get started.</p>
          </div>

          {/* Error Message */}
          {error && (
            <div 
              className="alert alert-danger text-center" 
              style={{ borderRadius: "10px" }}
            >
              {error}
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                className="form-control py-2"
                style={{ borderRadius: "10px", border: "1px solid #dee2e6" }}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                className="form-control py-2"
                style={{ borderRadius: "10px", border: "1px solid #dee2e6" }}
                required
              />
            </div>
            
            <div className="mb-4">
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                className="form-control py-2"
                style={{ borderRadius: "10px", border: "1px solid #dee2e6" }}
                required
              />
            </div>
            
            <button 
              className="btn btn-primary w-100 py-2 fw-semibold"
              style={{ 
                borderRadius: "10px",
                fontSize: "16px",
                background: "linear-gradient(145deg, #0d6efd, #0b5ed7)",
                border: "none",
                boxShadow: "0 4px 15px rgba(13, 110, 253, 0.3)"
              }}
              onMouseOver={(e) => {
                e.target.style.background = "linear-gradient(145deg, #0b5ed7, #0a58ca)";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "linear-gradient(145deg, #0d6efd, #0b5ed7)";
              }}
            >
              Register
            </button>
          </form>

          {/* Additional Links */}
          <div className="text-center mt-4">
            <p className="text-muted mb-0">
              Already have an account?{" "}
              <a 
                href="/login" 
                className="text-decoration-none fw-semibold"
                style={{ color: "#0d6efd" }}
              >
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
