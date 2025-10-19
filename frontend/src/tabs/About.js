import React from "react";

export default function About() {
  return (
    <div className="container py-5" style={{ marginTop: "90px" }}>
      {/* Header Section */}
      <div className="text-center mb-5">
        
        <h1 className="fw-bold text-primary display-5 mb-3">About GlobeTrek</h1>
        <p className="text-muted fs-5 mx-auto" style={{ maxWidth: "700px" }}>
          Your AI-powered travel companion that transforms how you discover, plan, and experience the world
        </p>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-lg-6">
          <div 
            className="card shadow-lg border-0 p-4 h-100 glass-card"
            style={{ borderRadius: "20px" }}
          >
            <div className="d-flex align-items-center mb-3">
              <div className="icon-small bg-primary rounded-circle p-2 me-3">
                <i className="bi bi-bullseye text-white fs-5"></i>
              </div>
              <h4 className="fw-bold text-primary mb-0">Our Mission</h4>
            </div>
            <p className="text-muted fs-6 mb-0" style={{ lineHeight: "1.8" }}>
              GlobeTrek is designed to make travel planning effortless and personalized. 
              Using advanced AI technology, we craft tailored itineraries, suggest hidden gems, 
              and ensure that every trip becomes an unforgettable adventure. We believe that 
              travel should be about creating memories, not stressing over planning.
            </p>
          </div>
        </div>

        <div className="col-lg-6">
          <div 
            className="card shadow-lg border-0 p-4 h-100 glass-card"
            style={{ borderRadius: "20px" }}
          >
            <div className="d-flex align-items-center mb-3">
              <div className="icon-small bg-primary rounded-circle p-2 me-3">
                <i className="bi bi-star text-white fs-5"></i>
              </div>
              <h4 className="fw-bold text-primary mb-0">Why Choose Us?</h4>
            </div>
            <div className="text-muted">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                <span>Personalized AI-powered itineraries based on your interests</span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                <span>Curated and pre-suggested trips for endless inspiration</span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                <span>Live weather insights to plan your days perfectly</span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                <span>Easy, intuitive, and mobile-friendly interface</span>
              </div>
              <div className="d-flex align-items-center">
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                <span>Real-time destination recommendations</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="text-center p-4">
            <div className="feature-icon bg-primary rounded-circle p-3 mx-auto mb-3">
              <i className="bi bi-magic text-white fs-3"></i>
            </div>
            <h5 className="fw-bold text-primary">AI-Powered Planning</h5>
            <p className="text-muted">
              Smart itineraries generated instantly based on your preferences and travel style
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="text-center p-4">
            <div className="feature-icon bg-primary rounded-circle p-3 mx-auto mb-3">
              <i className="bi bi-compass text-white fs-3"></i>
            </div>
            <h5 className="fw-bold text-primary">Smart Suggestions</h5>
            <p className="text-muted">
              Discover hidden gems and popular spots tailored to your interests
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="text-center p-4">
            <div className="feature-icon bg-primary rounded-circle p-3 mx-auto mb-3">
              <i className="bi bi-cloud-sun text-white fs-3"></i>
            </div>
            <h5 className="fw-bold text-primary">Live Weather</h5>
            <p className="text-muted">
              Real-time weather updates to help you plan the perfect day outdoors
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      

      <style jsx>{`
        .glass-card {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.95) !important;
        }
        
        .icon-wrapper {
          transition: transform 0.3s ease;
        }
        
        .icon-wrapper:hover {
          transform: scale(1.1) rotate(10deg);
        }
        
        .icon-small {
          transition: transform 0.3s ease;
        }
        
        .feature-icon {
          transition: all 0.3s ease;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .feature-icon:hover {
          transform: scale(1.1) translateY(-5px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
        }
        
        .card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1) !important;
        }
      `}</style>
    </div>
  );
}