import React, { useState } from "react";
import api from "../api";

export default function AddItem() {
  const [item, setItem] = useState({ name: "", description: "", price: "" });
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("item", new Blob([JSON.stringify(item)], { type: "application/json" }));
    if (image) formData.append("image", image);

    await api.post("/items", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    alert("Item added successfully!");
  };

  return (
    <div className="container mt-4">
      <h3>Add Item</h3>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Item Name"
          onChange={e => setItem({ ...item, name: e.target.value })}/>
        <input className="form-control mb-2" placeholder="Description"
          onChange={e => setItem({ ...item, description: e.target.value })}/>
        <input className="form-control mb-2" placeholder="Price" type="number"
          onChange={e => setItem({ ...item, price: e.target.value })}/>
        <input className="form-control mb-2" type="file" accept="image/*"
          onChange={e => setImage(e.target.files[0])}/>
        <button className="btn btn-primary">Add Item</button>
      </form>
    </div>
  );
}
