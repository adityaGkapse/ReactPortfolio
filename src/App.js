// App.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from './components/navbar';
import Footer from './components/footer';
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/ProductCardMain";
import SignUp from "./components/Account/Account";
import Login from "./components/Login";
import { Landing } from "./components/Landing";
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<MovieCard />} />
        <Route path="/signup" element={<Landing />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/your-account" element={<SignUp />} />
        <Route path="/Login" element={<Login />} /> // ✅ This route must be there
      </Routes>
      <Footer />
    </>
  );
}

export default App;
