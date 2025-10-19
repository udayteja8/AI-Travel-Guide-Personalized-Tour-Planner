import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  
  const [message, setMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const showToast = (msg, type = "success") => {
    setMessage(msg);
    setToastType(type);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);


      showToast("Login Successful! ", "success");

      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      const errMsg = err.response?.data?.msg || "Login failed";
      setError(errMsg);
      showToast(errMsg, "error");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{
        height: "calc(100vh - 80px)",
        marginTop: "0px",
        padding: "0px",
      }}
    >
      <div
        className="card shadow-lg border-0"
        style={{
          width: "100%",
          maxWidth: "400px",
          borderRadius: "20px",
          background: "linear-gradient(145deg, #ffffff, #f8f9fa)",
          border: "none",
        }}
      >
        <div className="card-body p-5">
          {/* Globetrek Header */}
          <div className="text-center mb-4">
            <div className="d-flex justify-content-center align-items-center mb-3">
              <h2
                className="fw-bold mb-0"
                style={{
                  color: "#0d6efd",
                  fontSize: "28px",
                  letterSpacing: "0.5px",
                }}
              >
                <i
                  className="bi bi-globe-americas me-2"
                  style={{ color: "#007bff" }}
                ></i>
                Globetrek
              </h2>
            </div>
            <p className="text-muted">Welcome back! Please login.</p>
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

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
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
                placeholder="Enter your password"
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
                boxShadow: "0 4px 15px rgba(13, 110, 253, 0.3)",
              }}
              onMouseOver={(e) => {
                e.target.style.background =
                  "linear-gradient(145deg, #0b5ed7, #0a58ca)";
              }}
              onMouseOut={(e) => {
                e.target.style.background =
                  "linear-gradient(145deg, #0d6efd, #0b5ed7)";
              }}
            >
              Sign In
            </button>
          </form>

          {/* Additional Links */}
          <div className="text-center mt-4">
            <p className="text-muted mb-0">
              Don't have an account?{" "}
              <a
                href="/register"
                className="text-decoration-none fw-semibold"
                style={{ color: "#0d6efd" }}
              >
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Toast Box */}
<div
  className={`position-fixed top-0 end-0 m-3 rounded shadow ${message ? "" : "d-none"}`}
  style={{
    backgroundColor: "#00e76fff", 
    color: "#fff",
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

    </div>
  );
}
