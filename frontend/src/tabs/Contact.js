import React, { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    
  };

  return (
    <div className="container py-5" >
      <div className="row justify-content-center">
        <div className="col-lg-8 col-xl-6">
          <div 
            className="card shadow-lg border-0 p-4 glass-card"
            style={{ borderRadius: "20px" }}
          >
            {/* Header moved inside the box */}
            <div className="text-center mb-4">
              <h1 className="fw-bold  display-6 mb-2">Contact Us</h1>
              <p className="text-muted fs-6">
                We'd love to hear from you! 
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">
                    <i className="bi bi-person me-2 text-primary"></i>
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg border-0 shadow-sm"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    style={{ 
                      borderRadius: "12px", 
                      backgroundColor: "#f8f9fa",
                      fontSize: "1rem"
                    }}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">
                    <i className="bi bi-envelope me-2 text-primary"></i>
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg border-0 shadow-sm"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    style={{ 
                      borderRadius: "12px", 
                      backgroundColor: "#f8f9fa",
                      fontSize: "1rem"
                    }}
                    required
                  />
                </div>
              </div>

              <div className="mt-3">
                <label className="form-label fw-semibold text-dark">
                  <i className="bi bi-chat-dots me-2 text-primary"></i>
                  Subject
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg border-0 shadow-sm"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  style={{ 
                    borderRadius: "12px", 
                      backgroundColor: "#f8f9fa",
                    fontSize: "1rem"
                  }}
                  required
                />
              </div>

              <div className="mt-3">
                <label className="form-label fw-semibold text-dark">
                  <i className="bi bi-pencil me-2 text-primary"></i>
                  Your Message
                </label>
                <textarea
                  className="form-control form-control-lg border-0 shadow-sm"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your travel dreams, questions, or how we can help you..."
                  style={{ 
                    borderRadius: "12px", 
                    backgroundColor: "#f8f9fa",
                    fontSize: "1rem",
                    resize: "vertical"
                  }}
                  required
                ></textarea>
              </div>

              <div className="text-center mt-4">
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg rounded-pill px-5 fw-semibold shadow-sm"
                  style={{
                    background: "linear-gradient(135deg, #667eea, #764ba2)",
                    border: "none",
                    padding: "12px 40px",
                    fontSize: "1.1rem"
                  }}
                >
                  <i className="bi bi-send me-2"></i>
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .glass-card {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.95) !important;
        }
        
        .form-control:focus {
          box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25) !important;
          border-color: #667eea !important;
        }
      `}</style>
    </div>
  );
}