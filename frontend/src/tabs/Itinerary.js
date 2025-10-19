import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Itinerary({ user }) {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [plan, setPlan] = useState([]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("⚠️ Please login to check the itineraries!");
      navigate("/login");
      return;
    }

    if (!destination) return;

    setLoading(true);
    setPlan([]);
    setWeather(null);

    try {
      // Fetch weather
      const weatherRes = await axios.get(
        "http://localhost:5000/api/itineraries/weather",
        { params: { city: destination } }
      );
      setWeather(weatherRes.data);

      // Fetch itinerary
      const itineraryRes = await axios.post(
        "http://localhost:5000/api/itineraries",
        { destination, days: parseInt(days) }
      );
      setPlan(itineraryRes.data.itinerary);
    } catch (err) {
      console.error(err);
      alert("Failed to generate itinerary. Check backend!");
    }

    setLoading(false);
  };

  // Default background images
  const destinationBackgrounds = {
    paris: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    tokyo: "https://images.unsplash.com/photo-1540959733332-8ab48ee6d4af?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    maldives: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    default: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
  };

  const getBackgroundImage = () => {
    const dest = destination.toLowerCase();
    if (dest.includes("paris")) return destinationBackgrounds.paris;
    if (dest.includes("tokyo")) return destinationBackgrounds.tokyo;
    if (dest.includes("maldives")) return destinationBackgrounds.maldives;
    return destinationBackgrounds.default;
  };

  return (
    <div
      className="min-vh-100"
      style={{
        background: `linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url(${getBackgroundImage()})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        marginTop: "-70px",
        paddingTop: "70px"
      }}
    >
      <div className="container py-5">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-dark display-5 mb-2">🧭 Itinerary Builder</h1>
          <p className="text-muted fs-5">Create your perfect travel plan with AI-powered suggestions</p>
        </div>

        {/* Form */}
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 mb-5 glass-card" style={{ borderRadius: "20px" }}>
              <div className="card-body p-5">
                <form onSubmit={handleGenerate}>
                  <div className="row g-4">
                    <div className="col-md-8">
                      <label className="form-label fw-semibold text-dark fs-6">
                        <i className="bi bi-geo-alt me-2 text-primary"></i>
                        Destination
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-lg border-0 shadow-sm"
                        placeholder="e.g. Paris, Tokyo, Maldives..."
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        style={{ borderRadius: "12px", backgroundColor: "#f8f9fa" }}
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold text-dark fs-6">
                        <i className="bi bi-calendar3 me-2 text-primary"></i>
                        Days
                      </label>
                      <input
                        type="number"
                        className="form-control form-control-lg border-0 shadow-sm"
                        placeholder="e.g. 3"
                        value={days}
                        min="1"
                        max="15"
                        onChange={(e) => setDays(e.target.value)}
                        style={{ borderRadius: "12px", backgroundColor: "#f8f9fa" }}
                        required
                      />
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg px-5 rounded-pill shadow-sm fw-semibold"
                      disabled={loading}
                      style={{
                        background: "linear-gradient(135deg, #667eea, #764ba2)",
                        border: "none",
                        padding: "12px 40px",
                        fontSize: "1.1rem"
                      }}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Crafting Your Journey...
                        </>
                      ) : (
                        <>Generate Itinerary</>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Loading Animation */}
        {loading && (
          <div className="text-center mt-5">
            <div className="loading-animation">
              <div className="plane-icon">
                <i className="bi bi-airplane text-primary fs-1"></i>
              </div>
              <p className="mt-4 text-muted fs-5 fw-semibold">Planning your adventure...</p>
            </div>
          </div>
        )}

        {/* Weather */}
{weather && !loading && (
  <div className="text-center mb-4">
    <div className="d-inline-block p-3 rounded-3" 
         style={{
           background: "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)",
           color: "white"
         }}>
      <span className="fs-5">
        🌤️ Current Weather in <strong>{destination}</strong>: {weather.temp}°C
      </span>
    </div>
  </div>
)}

        {/* Itinerary */}
        {plan.length > 0 && !loading && user && (
          <div className="mt-4">
            <h4 className="fw-semibold text-center mb-4">
              Your {plan.length}-Days Plan for {destination}
            </h4>

            <div className="row g-4">
              {plan.map((day) => (
                <div className="col-md-4" key={day.day}>
                  <div
                    className="p-4 shadow-lg rounded-4 bg-white h-100"
                    style={{ borderLeft: "5px solid #667eea", transition: "transform 0.3s" }}
                  >
                    <h5 className="fw-bold">Day {day.day}: {day.title}</h5>
                    <p className="text-muted">{day.description}</p>
                    {weather && <p className="mb-0">🌡️ Temp: {weather.temp}°C</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .glass-card {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.95) !important;
        }
        .loading-animation .plane-icon {
          animation: float 2s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
