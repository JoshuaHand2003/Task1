
"use client";

import { useEffect, useState } from "react";

export default function Home() {

  // keep values entered by the user
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Send laptop details to api
  async function saveData() {

    if (!brand.trim() || !model.trim() || !price || !description.trim()) {
      setMessage("Please fill in all fields");
      return;
    }

    // make sure brand and model only have letters, numbers, spaces and hyphens
    const validName = /^[a-zA-Z0-9 -]+$/;

    if (!validName.test(brand) || !validName.test(model)) {
      setMessage("Brand and model can only contain letters, numbers, spaces and hyphens");
      return;
    }

    // make it so that the price is a positive number only  
    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setMessage("Please enter a valid price");
      return;
    }

    const params = new URLSearchParams({
      brand: brand.trim(),
      model: model.trim(),
      price: String(numericPrice),
      description: description.trim(),
    });

    const res = await fetch(`/api/addProduct?${params}`, {
      method: "GET",
    });

    // If it goes throug display that it did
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
    <section className="page" data-hydrated={isHydrated ? "true" : "false"}>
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
          min="0.01"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={saveData}>
          Add Laptop
        </button>

        <p>{message}</p>
      </div>
    </section>
  );
}
