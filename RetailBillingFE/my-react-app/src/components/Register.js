import React, { useState } from "react";
import api from "../api";

export default function Register() {
  const [user, setUser] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/auth/register", user);
    alert("User registered successfully!");
  };

  return (
    <div className="container mt-4">
      <h3>Register</h3>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Name" onChange={e => setUser({ ...user, name: e.target.value })}/>
        <input className="form-control mb-2" placeholder="Email" onChange={e => setUser({ ...user, email: e.target.value })}/>
        <input className="form-control mb-2" placeholder="Password" type="password" onChange={e => setUser({ ...user, password: e.target.value })}/>
        <button className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}
