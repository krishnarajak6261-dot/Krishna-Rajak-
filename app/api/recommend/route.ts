import { NextRequest, NextResponse } from "next/server";
import { recommendProducts } from "@/lib/products";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const need = String(body.need || "");
  const budget = Number(body.budget || 5000);
  const category = String(body.category || "");
  const recommendations = recommendProducts(need, budget, category).slice(0, 6);
  return NextResponse.json({ recommendations });
}
