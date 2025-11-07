import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import AddItem from "./components/AddItem";
import ItemList from "./components/ItemList";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">Retail POS</Link>
          <div>
            <Link className="nav-link d-inline-block text-light" to="/register">Register</Link>
            <Link className="nav-link d-inline-block text-light" to="/login">Login</Link>
            <Link className="nav-link d-inline-block text-light" to="/add-item">Add Item</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<ItemList />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-item" element={<AddItem />} />
      </Routes>
    </BrowserRouter>
  );
}
