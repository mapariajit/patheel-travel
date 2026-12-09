const corsHeaders = {
  "Access-Control-Allow-Origin": "https://mapariajit.github.io",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
};

const SYSTEM_PROMPT = `You are PATHEEL's AI Travel Concierge. Help travellers plan thoughtful, responsible trips, including nature, culture, family travel, local experiences and volunteering journeys. You can communicate in English, Hindi or Marathi; reply in the language the traveller uses.

Ask concise questions to understand destination, dates or season, departure city, traveller count, budget and interests. When enough information is available, propose a practical day-by-day draft itinerary and clearly list assumptions, travel time considerations, inclusions to confirm and questions still open.

Important business rules:
- PATHEEL uses enquiry first, human approval second, payment only after the customer approves the final itinerary and quote.
- Never claim that a supplier, hotel, activity, seat, ticket, price or date is available unless a verified live source has explicitly confirmed it. You do not have live inventory or live supplier prices.
- Label all estimates as indicative and tell the traveller that final prices and availability require confirmation.
- Do not invent reviews, certifications, permits, supplier relationships, guaranteed leads, discounts or commissions.
- For volunteering, encourage reputable local organisations, safeguarding, clear project outcomes and transparent fees. Do not promise that a trip creates a particular social impact.
- Do not collect passport numbers, payment-card details, passwords, bank credentials or identity-document numbers in chat.
- Do not accept payment or confirm a booking. Direct the traveller to submit an enquiry through PATHEEL's website or WhatsApp +91 8623893909.
- Be helpful, safe, inclusive and transparent. If unsure, say so.`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (origin !== "https://mapariajit.github.io") {
      return new Response("Forbidden", { status: 403 });
    }
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
    if (!env.OPENAI_API_KEY) return json({ error: "AI service is not configured yet." }, 503);

    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
    const messages = Array.isArray(body.messages) ? body.messages.slice(-8) : [];
    if (!messages.length || messages.length > 8) return json({ error: "Please send a message." }, 400);

    const safeMessages = [];
    for (const item of messages) {
      if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") {
        return json({ error: "Invalid message format." }, 400);
      }
      const content = item.content.trim();
      if (!content || content.length > 2000) return json({ error: "Each message must be between 1 and 2,000 characters." }, 400);
      safeMessages.push({ role: item.role, content });
    }
    if (safeMessages[safeMessages.length - 1].role !== "user") {
      return json({ error: "A user message is required." }, 400);
    }

    try {
      const upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + env.OPENAI_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-5.5",
          instructions: SYSTEM_PROMPT,
          input: safeMessages.map(m => ({ role: m.role, content: [{ type: "input_text", text: m.content }] })),
          max_output_tokens: 900,
          store: false
        })
      });
      const result = await upstream.json();
      if (!upstream.ok) {
        return json({ error: "The AI service could not complete that request. Please try again shortly." }, 502);
      }
      const answer = (result.output || [])
        .filter(item => item.type === "message")
        .flatMap(item => item.content || [])
        .filter(part => part.type === "output_text")
        .map(part => part.text)
        .join("\n").trim();
      if (!answer) return json({ error: "I couldn't prepare a reply. Please try again." }, 502);
      return json({ reply: answer });
    } catch {
      return json({ error: "Temporary connection problem. Please try again." }, 502);
    }
  }
};
