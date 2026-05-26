import { NextRequest, NextResponse } from "next/server";
import { recommendBuild } from "@/lib/recommender";
import type { RecommendationInput } from "@/types";

export async function POST(request: NextRequest) {
  let body: Partial<RecommendationInput>;
  try {
    const parsed: unknown = await request.json();
    body = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Partial<RecommendationInput>) : {};
  } catch {
    return NextResponse.json({ error: "请求体必须是有效的 JSON 对象。" }, { status: 400 });
  }

  const requestedBudget = body.budget === undefined ? 8000 : Number(body.budget);
  if (!Number.isFinite(requestedBudget) || requestedBudget < 0) {
    return NextResponse.json({ error: "预算必须是大于或等于 0 的数字。" }, { status: 400 });
  }

  const result = recommendBuild({
    prompt: typeof body.prompt === "string" ? body.prompt : "",
    budget: requestedBudget,
    useCase: typeof body.useCase === "string" ? body.useCase : "游戏",
    resolution: typeof body.resolution === "string" ? body.resolution : "2K",
    aesthetic: typeof body.aesthetic === "string" ? body.aesthetic : "实用"
  });

  return NextResponse.json(result);
}
