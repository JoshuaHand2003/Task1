// Match each laptop to its Bunny CDN image
const imageUrls: { [key: string]: string } = {
  "Acer A14": "https://laptop-images.b-cdn.net/acer-a14.jpg",
  "Acer S15": "https://laptop-images.b-cdn.net/acer-s15.jpg",
  "Dell G15 Gaming": "https://laptop-images.b-cdn.net/dell-g15-gaming.jpg",
  "Dell Inspiron 15": "https://laptop-images.b-cdn.net/dell-inspirion-15.jpg",
  "Dell Latitude 5440": "https://laptop-images.b-cdn.net/dell-latitude-5440.jpg",
  "Dell XPS 13": "https://laptop-images.b-cdn.net/dell-xps-13.jpg",
  "Lenovo L14": "https://laptop-images.b-cdn.net/lenovo-l14.jpg",
  "Lenovo M15": "https://laptop-images.b-cdn.net/lenovo-m15.jpg",
  "Lenovo X13": "https://laptop-images.b-cdn.net/lenovo-x13.jpg",
  "Lenovo Z16": "https://laptop-images.b-cdn.net/lenovo-z16.jpg",
  "test laptop" : "https://laptop-images.b-cdn.net/test-laptop.jpg",
};

export default async function Home() {

  // Get all products from our API
  const res = await fetch("http://localhost:3000/api/getAll");

  const data: {
    id: string;
    brand: string;
    model: string;
    description: string;
    price: number;
  }[] = await res.json();

  return (
    <section className="page">

      <h1>Products</h1>

      <div className="card">

        <h2>All laptops</h2>

        {data.map((item) => (
          <div key={item.id}>

            <img
              src={imageUrls[`${item.brand} ${item.model}`]}
              alt={`${item.brand} ${item.model}`}
              style={{ width: "220px", height: "150px", objectFit: "contain" }}
            />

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
