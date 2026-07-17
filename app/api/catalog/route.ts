import { NextResponse } from "next/server";
import { getCatalog } from "@/lib/bundle/catalog";

export function GET() {
  return NextResponse.json(getCatalog());
}
