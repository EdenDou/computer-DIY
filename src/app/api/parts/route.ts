import { NextResponse } from "next/server";
import { parts } from "@/data/parts";

export function GET() {
  return NextResponse.json({ parts });
}
