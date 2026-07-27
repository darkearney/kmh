import { NextRequest, NextResponse } from "next/server";
import {
  cartCreate,
  cartLinesAdd,
  cartLinesUpdate,
  cartLinesRemove,
  cartGet,
} from "@/lib/shopify";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    let cart = null;

    switch (action) {
      case "create":
        cart = await cartCreate(body.lines || []);
        break;

      case "add":
        if (!body.cartId || !body.lines) {
          return NextResponse.json({ message: "cartId and lines required" }, { status: 400 });
        }
        cart = await cartLinesAdd(body.cartId, body.lines);
        break;

      case "update":
        if (!body.cartId || !body.lines) {
          return NextResponse.json({ message: "cartId and lines required" }, { status: 400 });
        }
        cart = await cartLinesUpdate(body.cartId, body.lines);
        break;

      case "remove":
        if (!body.cartId || !body.lineIds) {
          return NextResponse.json({ message: "cartId and lineIds required" }, { status: 400 });
        }
        cart = await cartLinesRemove(body.cartId, body.lineIds);
        break;

      case "get":
        if (!body.cartId) {
          return NextResponse.json({ message: "cartId required" }, { status: 400 });
        }
        cart = await cartGet(body.cartId);
        break;

      default:
        return NextResponse.json({ message: "Invalid action" }, { status: 400 });
    }

    return NextResponse.json({ cart });
  } catch (error) {
    console.error("Cart API error:", error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Cart operation failed" },
      { status: 500 }
    );
  }
}