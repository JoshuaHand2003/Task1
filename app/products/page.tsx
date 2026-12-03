export default async function Home() {

  // Get all products from the API
  const res = await fetch("http://localhost:3000/api/getAll");

  const data: {
    id: string;
    brand: string;
    model: string;
    description: string;
    price: number;
  }[] = await res.json(); // change the api response into actual data

  return (
    <section className="page">

      <h1>Products</h1>

      <div className="card">

        <h2>All laptops</h2>
            
        {data.map((item) => (
          <div key={item.id}>

            <h3>{item.brand} {item.model}</h3>
            <p>Brand: {item.brand}</p> 
            <p>Model: {item.model}</p> 
            <p>Price: €{item.price}</p> 
            <p>Description: {item.description}</p> 

            <hr />

          </div>
        ))}

      </div>

    </section>
  );
}