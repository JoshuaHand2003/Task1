import { createClient } from "redis";

const client = createClient({
  username: "default",
  password: "SsgBxPvRbTU5Z7YtLCtCUo7Ljpj2YdfN",
  socket: {
    host: "relevant-knowledgeable-toy-21921.db.redis.io",
    port: 19497,
  },
});

client.on("error", err => console.log("Redis Client Error", err));

// Connect to Redis
async function connectRedis() {
  if (!client.isOpen) {
    await client.connect();
  }
}

export { client, connectRedis };

