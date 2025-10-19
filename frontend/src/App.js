import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./tabs/Navbar";
import Homee from "./tabs/Homee";
import Itinerary from "./tabs/Itinerary";
import Suggested from "./tabs/Suggested";
import Contact from "./tabs/Contact";
import About from "./tabs/About";
import Login from "./tabs/Login";
import Signup from "./tabs/Signup";
import Profile from "./tabs/Profile";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <div style={{ marginTop: "80px" }}>
        <Routes>
          <Route path="/" element={<Homee />} />
          <Route path="/itinerary" element={<Itinerary  user={user}/>} />
          <Route path="/suggested" element={<Suggested />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />
          <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

