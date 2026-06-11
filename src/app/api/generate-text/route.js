export const dynamic = "force-dynamic";

const categories = [
  "vibes",
  "educational",
  "quotes",
  "funny",
  "serious",
  "playful",
  "football",
  "anime"
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export async function GET() {
  const category = pick(categories);
  const seed = Math.random().toString(36).slice(2);

  const styles = {
    vibes: "casual street tone",
    educational: "simple learning facts",
    quotes: "motivational quote style",
    funny: "humor and jokes",
    serious: "formal tone",
    playful: "light fun tone",
    football: "sports commentary style",
    anime: "anime dialogue style"
  };

  const systemPrompt = `
You are a typing test generator.

HARD RULES:
- output MUST be new every time
- no repeated sentence patterns
- no fixed phrases like "focus builds"
- no numbers
- no symbols
- only plain English words
- 6 sentences max
- 8 to 12 words per sentence

STYLE:
${category} → ${styles[category]}

IMPORTANT:
You must avoid repeating ANY previous structure.
Change vocabulary completely every output.
`;

  const res = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `seed=${seed}` }
        ],
        temperature: 2,
        top_p: 1,
        presence_penalty: 2,
        frequency_penalty: 2
      })
    }
  );

  const data = await res.json();

  let text = data?.choices?.[0]?.message?.content || "";

  text = text
    .replace(/[0-9]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return Response.json(
    {
      text,
      category,
      seed
    },
    {
      headers: {
        "Cache-Control": "no-store"
      }
    }
  );
}