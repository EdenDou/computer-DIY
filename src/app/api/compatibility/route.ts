import { NextRequest, NextResponse } from "next/server";
import { parts } from "@/data/parts";
import { checkCompatibility } from "@/lib/compatibility";
import type { BuildSelection, PartCategory } from "@/types";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "请求体必须是有效的 JSON 对象。" }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "配置必须是对象。" }, { status: 400 });
  }

  const selection = Object.entries(body).reduce<BuildSelection>((result, [category, submittedPart]) => {
    const partId =
      submittedPart && typeof submittedPart === "object" && "id" in submittedPart && typeof submittedPart.id === "string"
        ? submittedPart.id
        : undefined;
    const part = parts.find((item) => item.category === category && item.id === partId);
    if (part) {
      result[category as PartCategory] = part;
    }
    return result;
  }, {});

  return NextResponse.json({ issues: checkCompatibility(selection) });
}
