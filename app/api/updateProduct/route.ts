// Import tools for handling API requests and responses
import { NextRequest, NextResponse } from "next/server";

// Import our PocketBase connection and login function
import { db, authenticate } from "@/lib/database";

export async function PATCH(request: NextRequest) {
  try {
    await authenticate();

    const { searchParams } = new URL(request.url);

    // get the product details from the URL
    const id = searchParams.get("id");
    const brand = searchParams.get("brand");
    const model = searchParams.get("model");
    const description = searchParams.get("description");
    const price = searchParams.get("price");

    if (!id || !brand || !model || !description || price === null || price.trim() === "") {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // updtae the product in PocketBase
    const product = await db.collection("products").update(id, {
      brand,
      model,
      description,
      price: Number(price),
    });

    return NextResponse.json(product, { status: 200 });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}