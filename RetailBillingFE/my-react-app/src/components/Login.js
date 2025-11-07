import React, { useState } from "react";
import api from "../api";

export default function Login() {
  const [cred, setCred] = useState({ email: "", password: "" });

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/login", cred);
    if (res.data.ok) {
      alert(`Welcome, ${res.data.user.name}`);
      localStorage.setItem("user", JSON.stringify(res.data.user));
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Login</h3>
      <form onSubmit={handleLogin}>
        <input className="form-control mb-2" placeholder="Email" onChange={e => setCred({ ...cred, email: e.target.value })}/>
        <input className="form-control mb-2" placeholder="Password" type="password" onChange={e => setCred({ ...cred, password: e.target.value })}/>
        <button className="btn btn-success">Login</button>
      </form>
    </div>
  );
}
