import { client, connectRedis } from "@/lib/redis";

// Make sure Redis is called when the homepage loads
export const dynamic = "force-dynamic";

export default async function Home() {

  // connecs to Redis
  await connectRedis();

  // Get homepage text from Redis
  let homepageText = await client.get("homepage");

  // put the text ino Redis if its not there
  if (!homepageText) {
    homepageText = JSON.stringify({
      eyebrow: "",
      title: "Home",
      description: "",
      heading: "Welcome!",
      message: "Welcome to the app.",
    });

    await client.set("homepage", homepageText);
  }

  const content = JSON.parse(homepageText);

  return (
    <section className="page">
      <p className="eyebrow">{content.eyebrow}</p>

      <h1>{content.title}</h1>

      <p className="description">{content.description}</p>

      <div className="card">
        <h2>{content.heading}</h2>
        <p>{content.message}</p>
      </div>
    </section>
  );
}

// 
// client.get() = gets the homepage text.
// client.set() = sets homepage text.
// JSON.stringify() = changes the text into a format we can store (String).
// JSON.parse() = Converts the database infor back into usable data.