import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "message is required" },
        { status: 400 }
      );
    }

    const baseUrl = process.env.FREELLM_API_BASE_URL || "http://127.0.0.1:31415/v1";
    const apiKey = process.env.FREELLM_API_KEY || "freellmapi-a5ad1ce4efcb57b1518681b6f99fbbb2b03d083ba2d971d1";
    const model = process.env.FREELLM_API_MODEL || "auto";

    const freellmRes = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: "You are Otari AI, a helpful assistant for KakeiKanri - a personal finance and debt management app. Help users with budgeting, debt payoff strategies, and financial planning." },
          { role: "user", content: message },
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!freellmRes.ok) {
      const errorText = await freellmRes.text();
      return NextResponse.json(
        { error: `freellmapi error: ${freellmRes.status} ${errorText}` },
        { status: freellmRes.status }
      );
    }

    const freellmData = await freellmRes.json();
    const reply = freellmData?.choices?.[0]?.message?.content || "No response from AI service";

    return NextResponse.json({ reply });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to contact AI service" },
      { status: 500 }
    );
  }
}
