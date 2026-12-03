import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    await authenticate(); //connects to pocketbase

    const { searchParams } = new URL(request.url); //collects info from the URL

    // Get the laptop details from the URL
    const brand = searchParams.get("brand");
    const model = searchParams.get("model");
    const description = searchParams.get("description");
    const price = searchParams.get("price");

    // Check all fields have been entered
    if (!brand || !model || !description || price === null || price.trim() === "") {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Add the laptop to the products collection
    const product = await db.collection("products").create({
      brand,
      model,
      description,
      price: Number(price),
    });

    return NextResponse.json(product, { status: 201 });

  } catch (error) {
    console.error(error);
//return the result response
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}