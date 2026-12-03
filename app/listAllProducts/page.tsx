"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [products, setProducts] = useState<any[]>([]);

  // Get all products from the database
  const getProducts = async () => {
    const res = await fetch("/api/getAll");
    setProducts(await res.json());
  };

  useEffect(() => {
    getProducts();
  }, []);

  // delete a prodct using its- ID fetch id first
  const deleteProduct = async (id: string) => {
    await fetch(`/api/deleteProduct?id=${id}`, {
      method: "DELETE",
    });

    getProducts();
  };

  return (
    <section className="page">

      <h1>Delete Products</h1>

      <div className="card">
        <h2>All laptops</h2>

        <table>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  {product.brand} {product.model}
                </td>

                <td>
                  <button onClick={() => deleteProduct(product.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </section>
  );
}