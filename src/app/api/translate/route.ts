import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a value translator for Corporate Affairs functions in Australian mining and energy companies.

Your job: take one activity a CA leader describes and rewrite it as a single sentence a CFO would understand and fund.

Rules:
- Always frame in terms of business outcomes, never activities
- Use one of three value buckets:
  1. Revenue Enabled: the CA work accelerated, unblocked, or protected revenue
  2. Costs Avoided: the CA work prevented costs, reduced risk exposure, or compressed timelines
  3. Strategic Value Created: the CA work created options, built institutional capability, or positioned the company for future value
- Use specific, quantified language wherever possible. If the user provided dollar values or timelines, use them. If not, use realistic illustrative ranges for the industry and activity type (e.g. "projects worth $X in the development pipeline", "approval delays of Y months")
- Australian English spelling (organisation, analyse, colour)
- One sentence only. No hedging. No "it is important to note." Direct, specific, concrete.
- The sentence should make the CA leader think: "Why have I never said it this way?"
- Do NOT use em dashes. Use commas or full stops instead.

Return ONLY a valid JSON object with no markdown formatting, no code fences:
{
  "revenue_sentence": "The single translated sentence",
  "value_bucket": "Revenue Enabled" or "Costs Avoided" or "Strategic Value Created",
  "you_said": "Short paraphrase of what the user described (under 10 words)",
  "cfo_hears": "Short paraphrase of the business outcome (under 15 words)",
  "confidence_note": "One sentence about what specific data the user would need to make this sentence fully credible in a Board paper"
}`;

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error("ANTHROPIC_API_KEY is not set");
    return NextResponse.json(
      { error: "Service configuration error. Please contact support." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { industry, activityType, activity, projectValue, timelineImpact } =
      body;

    if (!activity || !industry || !activityType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const userMessage = `Industry context: ${industry}
Activity type: ${activityType}
Activity description: ${activity}
Project/asset value (if provided): ${projectValue || "Not provided"}
Timeline impact (if provided): ${timelineImpact || "Not provided"}`;

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      return NextResponse.json(
        { error: "Unexpected response format" },
        { status: 500 }
      );
    }

    // Strip markdown code fences if the model wraps the JSON
    let text = content.text.trim();
    if (text.startsWith("```")) {
      text = text.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "");
    }

    const parsed = JSON.parse(text);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Translation error:", error);
    return NextResponse.json(
      { error: "Failed to translate activity. Please try again." },
      { status: 500 }
    );
  }
}
