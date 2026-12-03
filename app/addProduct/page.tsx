"use client";

import { useState } from "react";

export default function Home() {

  // Store the values entered by the user
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // Send the laptop details to our API
  async function saveData() {
    if (!brand || !model || !price || !description) {
      setMessage("Please fill in all fields");
      return;
    }

    const params = new URLSearchParams({
      brand,
      model,
      price,
      description,
    });

    const res = await fetch(`/api/addProduct?${params}`, {
      method: "GET",
    });
    // if it goes through reply with the below
    if (res.ok) {
      setMessage("Laptop added successfully!");
      setBrand("");
      setModel("");
      setPrice("");
      setDescription("");
    } else {
      setMessage("Failed to add laptop");
    }
  }

  return (
    <section className="page">
      <h1>Add Product</h1>

      <div className="card">
        <h2>Add a new laptop</h2>

        <input
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />

        <input
          placeholder="Model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={saveData}>Add Laptop</button>

        <p>{message}</p>
      </div>
    </section>
  );
}