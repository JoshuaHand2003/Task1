// tells nextjs to run as client component *allows user interactions be handled*

"use client";

// Import React tool for storing the info
import { useState } from "react";

export default function Home() {

  const [id, setId] = useState("");
  const [product, setProduct] = useState<any>(null);
  const [message, setMessage] = useState("");

  // Get a single product using the products ID
  async function getProduct() {

    const params = new URLSearchParams({ id });

    const res = await fetch(`/api/getOne?${params}`);
    const data = await res.json();

    if (res.ok) {
      setProduct(data);
      setMessage("");
    } else {
      setProduct(null);
      setMessage("Product not found");
    }
  }

  return (
    <section className="page">

      <h1>Single Product</h1>

      <div className="card">
        <h2>Find a laptop</h2>

        <input
          placeholder="Enter Product ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <button onClick={getProduct}>Find Product</button>

        <p>{message}</p>

        {product && (
          <div>
            <h2>{product.brand} {product.model}</h2>
            <p>Brand: {product.brand}</p>
            <p>Model: {product.model}</p>
            <p>Price: €{product.price}</p>
            <p>Description: {product.description}</p>
          </div>
        )}

      </div>

    </section>
  );
}

// notes to know
// useState) = keeps information on the page.
// URLSearchParams = gets the product ID for the URL.
// fetch() = Calls our API.
// getProduct() = gets the selected laptop
// setProduct() = sets the returned laptop