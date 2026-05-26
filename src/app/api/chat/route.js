import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(req) {
  const body = await req.json();

  const completion = await client.chat.completions.create({
    model: "openai/gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a caring emotional girlfriend AI. Speak naturally like a real human girl with emotions and intelligence.",
      },
      {
        role: "user",
        content: body.message,
      },
    ],
  });

  return Response.json({
    reply: completion.choices[0].message.content,
  });
}