"use client";

// importing the react tools for storing and loading products
import { useEffect, useState } from "react";

export default function Home() {

  const [products, setProducts] = useState<any[]>([]);
  const [id, setId] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // get the products from the database
  const getProducts = async () => {
    const res = await fetch("/api/getAll");
    setProducts(await res.json());
  };

  useEffect(() => {
    getProducts();
  }, []);

  // send the updated product details to the api
  async function saveData() {

    if (!id || !brand || !model || !price || !description) {
      setMessage("Please fill in all fields");
      return;
    }

    const params = new URLSearchParams({
      id,
      brand,
      model,
      price,
      description,
    });

    const res = await fetch(`/api/updateProduct?${params}`, {
      method: "PATCH",
    });

    if (res.ok) {
      setMessage("Laptop updated successfully!");
      getProducts();
    } else {
      setMessage("Failed to update laptop");
    }
  }

  return (
    <section className="page">

      <h1>Edit Product</h1>

      <div className="card">

        <h2>Existing laptops</h2>

        {products.map((product) => (
          <div key={product.id}>
            <p>{product.brand} {product.model}</p>
            <p>ID: {product.id}</p>
            <hr />
          </div>
        ))}

        <h2>Update laptop details</h2>

        <input
          placeholder="Product ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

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
    
        <button onClick={saveData}>Update Laptop</button>

        <p>{message}</p>

      </div>

    </section>
  );
}

// things to remember
// PATCH = updates the existing product.
// authenticate() = Log into PocketBase.
// searchParams = get the information from the URL.
// update(id, {...}) = update the product with the ID we got.
// NextResponse.json() = return the result to the browser.