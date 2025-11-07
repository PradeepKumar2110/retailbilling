import React, { useEffect, useState } from "react";
import api from "../api";

export default function ItemList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/items").then(res => setItems(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h3>Items</h3>
      <div className="row">
        {items.map(i => (
          <div className="col-md-3" key={i.id}>
            <div className="card mb-3">
              {i.imagePath && (
                <img src={`http://localhost:8080/${i.imagePath}`} alt={i.name} className="card-img-top" />
              )}
              <div className="card-body">
                <h5>{i.name}</h5>
                <p>{i.description}</p>
                <p>₹{i.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
