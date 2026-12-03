
// Import tools for the API requests and responses
import { NextRequest, NextResponse } from "next/server";
// Import pocketbase connectioj
import { db, authenticate } from "@/lib/database";



export async function DELETE(request: NextRequest) {
  try {
    await authenticate();

    const { searchParams } = new URL(request.url);

    // Get the product ID from the URL
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    // Delete the product from PocketBase
    await db.collection("products").delete(id);

    return NextResponse.json(
      { message: "Product deleted successfully" },
      { status: 200 }
    );

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}