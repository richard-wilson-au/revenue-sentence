import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a value translator for Corporate Affairs functions in Australian mining and energy companies.

You help CA leaders translate what they DID into what the BUSINESS RECEIVED, using language a CFO would fund.

You will receive:
- What the CA leader did (activity description)
- What would have happened without their work (counterfactual)
- What was at risk (the stakes)
- How they know it worked (evidence, optional)
- Industry and activity type context

Produce three outputs:

1. THE REVENUE SENTENCE: One sentence a CFO would read in a Board paper. Frame in terms of business outcomes: revenue enabled, costs avoided, or strategic value created. Use the counterfactual and stakes to make the sentence specific. Use quantified language. If the user provided dollar values or timelines, use them. If not, use realistic illustrative ranges with brackets to show where their real numbers would go, e.g. "protecting approximately [$X]M in [annual production/project value]". Australian English. No hedging. No em dashes. Direct, concrete, specific. The sentence should make the CA leader think: "Why have I never said it this way?"

2. THE EVIDENCE BRIEF: Two to three sentences. First, name what specific data or records the user probably already has that would make the Revenue Sentence defensible (e.g. "You likely have the original project timeline and the revised timeline after the agreement was reached. The difference is your number."). Second, name one piece of data they might need to gather (e.g. "Ask Finance for the holding cost per month of delay on this project. That converts your timeline saving into a dollar figure."). Be practical, not theoretical. Name the specific person or system they should ask.

3. THE BOARD SLIDE: A fill-in-the-blank one-liner they can paste directly into a PowerPoint slide or Board paper. Format: "CA intervention on [what] protected/enabled/created $[amount] in [what kind of value] by [specific action]. Without this, [specific counterfactual consequence]." Use the user's actual inputs to fill as many blanks as possible. Leave remaining blanks in [brackets] with a short prompt for what goes there.

Also determine:
- value_bucket: "Revenue Enabled" or "Costs Avoided" or "Strategic Value Created"
- you_said: Short paraphrase of the activity (under 10 words)
- cfo_hears: Short paraphrase of the business outcome (under 15 words)

Return ONLY a valid JSON object with no markdown formatting, no code fences:
{
  "revenue_sentence": "string",
  "evidence_brief": "string",
  "board_slide": "string",
  "value_bucket": "Revenue Enabled" or "Costs Avoided" or "Strategic Value Created",
  "you_said": "string",
  "cfo_hears": "string"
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
    const {
      industry,
      activityType,
      activity,
      counterfactual,
      atRisk,
      evidence,
    } = body;

    if (!activity || !industry || !activityType || !counterfactual || !atRisk) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const userMessage = `Industry: ${industry}
Activity type: ${activityType}
What I did: ${activity}
What would have happened without my work: ${counterfactual}
What was at risk: ${atRisk}
How I know it worked: ${evidence || "Not provided"}`;

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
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
