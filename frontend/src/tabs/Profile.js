import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Profile({ user, setUser }) {
  const [itineraries, setItineraries] = useState([]);

  useEffect(() => {
    if (user) {
      const token = localStorage.getItem("token");
      axios
        .get("http://localhost:5000/api/itineraries", {
          headers: { "x-auth-token": token },
        })
        .then((res) => setItineraries(res.data))
        .catch((err) => console.log(err));
    }
  }, [user]);

  if (!user) return <p className="container py-5">Please login first.</p>;

  return (
    <div className="container py-5" style={{ marginTop: "80px" }}>
      <h2>Welcome, {user.name}!</h2>
      <h4 className="mt-4">Your Itineraries</h4>
      {itineraries.length === 0 ? (
        <p>You have no saved itineraries.</p>
      ) : (
        <ul className="list-group">
          {itineraries.map((it) => (
            <li key={it._id} className="list-group-item">
              <strong>{it.title}</strong> - {it.destination}, {it.days} days
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
