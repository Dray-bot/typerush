export async function POST(req) {
  const body = await req.json();

  const { wpm, accuracy, errors, text, input } = body;

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-70b-versatile",
        messages: [
          {
            role: "system",
            content: "You are a typing coach. Give short direct feedback. No fluff. Focus on improvement."
          },
          {
            role: "user",
            content: `
WPM: ${wpm}
Accuracy: ${accuracy}
Errors: ${errors}
Typed Text: ${input}
Target Text: ${text}

Give:
1 weakness
1 improvement tip
1 next challenge level
            `
          }
        ]
      })
    });

    const data = await res.json();
    const feedback = data?.choices?.[0]?.message?.content || "Keep practicing consistency.";

    return Response.json({ feedback });

  } catch {
    return Response.json({
      feedback: "Focus on accuracy first. Speed comes after control."
    });
  }
}