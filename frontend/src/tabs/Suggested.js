import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Suggested() {
  const [recentPlace, setRecentPlace] = useState("");
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAvailable, setIsAvailable] = useState(null);
  const [user, setUser] = useState(null); 

  const navigate = useNavigate();

  // Login check on mount
  useEffect(() => {
    const loggedInUser = localStorage.getItem("user");
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    } 
    
  }, [navigate]);

  const destinationEmojis = {
    Paris: "🗼",
    Tokyo: "🗾",
    Dubai: "🏙",
    Bali: "🏝",
    "New York": "🗽",
    London: "🎡",
    Japan: "🎌",
    India: "🕌",
    Egypt: "🐪",
    Spain: "🎭",
    Australia: "🦘",
    Singapore: "🦁",
    "Los Angeles": "🎬",
    Italy: "🍕",
    Germany: "🍺",
    Thailand: "🐘",
    Canada: "🍁",
    Brazil: "⚽",
    "South Africa": "🦁",
    Switzerland: "🏔",
    Greece: "🏛",
    Turkey: "🕌",
    Indonesia: "🌴",
    Malaysia: "🏙",
    Vietnam: "🍜",
    China: "🐉",
    UK: "☕",
    Mexico: "🌮",
    "New Zealand": "🥝",
    Norway: "❄",
    Morocco: "🐫",
    Portugal: "🌊",
  };

  const availableDestinations = Object.keys(destinationEmojis);

  const handleSearch = async () => {
    if (!user) {
      alert("⚠️ Please login to check suggested trips!");
      navigate("/login");
      return;
    }

    if (!recentPlace.trim()) {
      setError("Please enter a destination");
      return;
    }

    setLoading(true);
    setError("");
    setTrips([]);
    setIsAvailable(null);

    const normalizedPlace = recentPlace.trim();

    const exactMatch = availableDestinations.find(
      (dest) => dest.toLowerCase() === normalizedPlace.toLowerCase()
    );

    if (exactMatch) {
      try {
        const wikiRes = await axios.get(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
            exactMatch
          )}`,
          { timeout: 5000 }
        );

        const trip = {
          name: wikiRes.data.title || exactMatch,
          country: wikiRes.data.title || exactMatch,
          highlights:
            (wikiRes.data.extract
              ? wikiRes.data.extract.substring(0, 150)
              : "A beautiful destination") + "...",
          bestTime: "Anytime",
          price: `₹${(Math.floor(Math.random() * 90000) + 60000).toLocaleString()}`,
          image:
            wikiRes.data.thumbnail?.source || "https://via.placeholder.com/400x220",
          link:
            wikiRes.data.content_urls?.desktop?.page ||
            `https://en.wikipedia.org/wiki/${exactMatch}`,
          emoji: destinationEmojis[exactMatch] || "🌍",
        };

        setTrips([trip]);
        setIsAvailable(true);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch data from Wikipedia.");
        setIsAvailable(false);
      } finally {
        setLoading(false);
      }
    } else {
      try {
        const suggestions = availableDestinations
          .sort(() => 0.5 - Math.random())
          .slice(0, 5);

        const tripsData = await Promise.all(
          suggestions.map(async (dest) => {
            try {
              const wikiRes = await axios.get(
                `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
                  dest
                )}`,
                { timeout: 5000 }
              );

              return {
                name: wikiRes.data.title || dest,
                country: wikiRes.data.title || dest,
                highlights:
                  (wikiRes.data.extract
                    ? wikiRes.data.extract.substring(0, 150)
                    : "A beautiful destination") + "...",
                bestTime: "Anytime",
                price: `₹${(Math.floor(Math.random() * 90000) + 60000).toLocaleString()}`,
                image:
                  wikiRes.data.thumbnail?.source ||
                  "https://via.placeholder.com/400x220",
                link:
                  wikiRes.data.content_urls?.desktop?.page ||
                  `https://en.wikipedia.org/wiki/${dest}`,
                emoji: destinationEmojis[dest] || "🌍",
              };
            } catch {
              return null;
            }
          })
        );

        setTrips(tripsData.filter(Boolean));
        setIsAvailable(false);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch similar destinations.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div
      className="min-vh-100 py-5"
      style={{
        marginTop: "30px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container">
        {/* Header Section */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-white display-5 mb-2">
            🌏 Discover Your Next Adventure
          </h1>
          <p className="text-white fs-5 opacity-75">
            Explore top destinations based on your interests
          </p>
        </div>

        {/* Search Section */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 glass-card">
              <div className="card-body p-4">
                <div className="row g-3 align-items-center">
                  <div className="col-md-8">
                    <label className="form-label fw-semibold text-dark mb-2">
                     Start your journey: where to next?
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg border-0 shadow-sm"
                      placeholder="e.g., Paris, Tokyo, Bali..."
                      value={recentPlace}
                      onChange={(e) => setRecentPlace(e.target.value)}
                      onKeyPress={handleKeyPress}
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#f8f9fa",
                        fontSize: "1.1rem",
                      }}
                    />
                  </div>
                  <div className="col-md-4 d-flex align-items-end">
                    <button
                      className="btn btn-primary btn-lg w-100 rounded-pill shadow-sm fw-semibold"
                      onClick={handleSearch}
                      disabled={loading}
                      style={{
                        background: "linear-gradient(135deg, #667eea, #764ba2)",
                        border: "none",
                        padding: "12px 30px",
                        fontSize: "1.1rem",
                      }}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Searching...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-search me-2"></i>
                          Find Trips
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="row justify-content-center mb-4">
            <div className="col-lg-6">
              <div className="alert alert-danger d-flex align-items-center border-0 shadow-sm">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            </div>
          </div>
        )}

        {/* Loading Animation */}
        {loading && (
          <div className="text-center mt-5">
            <div className="loading-animation">
              <div className="plane-icon">
                <i className="bi bi-airplane text-white fs-1"></i>
              </div>
              <p className="mt-4 text-white fs-5 fw-semibold">
                Discovering amazing destinations for you...
              </p>
            </div>
          </div>
        )}

        {/* Results Section */}
        {!loading && trips.length > 0 && (
          <div className="mt-5">
            <div className="text-center mb-5">
              <h2 className="fw-bold text-white display-6 mb-2">
                {isAvailable
                  ? `The trip to ${trips[0].name} is available!`
                  : "Personalized Suggestions for You"}
              </h2>
              <p className="text-white fs-5 opacity-75">
                {isAvailable
                  ? "Plan your trip to this amazing destination!"
                  : `Based on your visit to ${recentPlace}`}
              </p>
            </div>

            <div className={`row g-4 ${isAvailable ? "justify-content-center" : ""}`}>
              {trips.map((trip, index) => (
                <div className={isAvailable ? "col-lg-6" : "col-lg-4 col-md-6"} key={index}>
                  <div
                    className="card h-100 border-0 shadow-lg trip-card"
                    style={{
                      borderRadius: "20px",
                      overflow: "hidden",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <div className="position-relative">
                      <img
                        src={trip.image}
                        className="card-img-top"
                        alt={trip.name}
                        style={{
                          height: "220px",
                          objectFit: "cover",
                          borderTopLeftRadius: "20px",
                          borderTopRightRadius: "20px",
                        }}
                      />
                    </div>

                    <div className="card-body p-4">
                      <h5 className="card-title fw-bold text-dark text-center mb-3">
                        {trip.emoji} {trip.name}
                      </h5>

                      <div>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="text-muted">
                            <strong>Location:</strong>
                          </span>
                          <span className="text-dark fw-semibold">{trip.country}</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="text-muted">
                            <strong>Highlights:</strong>
                          </span>
                          <span
                            className="text-dark fw-semibold text-end"
                            style={{ maxWidth: "60%" }}
                          >
                            {trip.highlights}
                          </span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="text-muted">
                            <strong>Best Time:</strong>
                          </span>
                          <span className="text-dark fw-semibold">{trip.bestTime}</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="text-muted">
                            <strong>Starting From:</strong>
                          </span>
                          <span className="text-success fw-bold">{trip.price}</span>
                        </div>
                      </div>

                      <div className="text-center mt-4">
  <button
    className="btn btn-primary rounded-pill fw-semibold"
    style={{
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      border: "none",
      padding: "12px 30px",
      fontSize: "1.1rem",
      minWidth: "150px",
    }}
    onClick={() => navigate("/itinerary", { state: { trip } })}
  >
    Plan Trip
  </button>
</div>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results / Empty State */}
        {!loading && trips.length === 0 && !error && (
          <div className="text-center mt-5">
            <div className="empty-state">
              <h4 className="text-white fw-semibold mb-3">Ready to Discover?</h4>
              <p className="text-white opacity-75 mb-4">
                Tell us where you've been, and we'll suggest your next amazing
                destination!
              </p>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        body {
          padding-top: 70px;
        }

        .glass-card {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.95) !important;
        }

        .trip-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2) !important;
        }

        .loading-animation .plane-icon {
          animation: float 2s ease-in-out infinite;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .trip-details {
          border-left: 3px solid #667eea;
          padding-left: 15px;
          background: rgba(102, 126, 234, 0.05);
          border-radius: 8px;
          padding: 15px;
        }

        .empty-state {
          padding: 60px 20px;
        }
      `}</style>
    </div>
  );
}
