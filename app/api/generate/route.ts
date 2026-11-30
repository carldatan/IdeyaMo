const MODEL = "gemini-3.1-flash-lite";

const responseSchema = {
  type: "object",
  properties: {
    ideas: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          summary: { type: "string" },
          objectives: { type: "array", items: { type: "string" } },
          features: { type: "array", items: { type: "string" } },
          techStack: { type: "array", items: { type: "string" } },
          plan: {
            type: "array",
            items: {
              type: "object",
              properties: {
                phase: { type: "string" },
                tasks: { type: "array", items: { type: "string" } },
              },
              required: ["phase", "tasks"],
            },
          },
        },
        required: ["title", "summary", "objectives", "features", "techStack", "plan"],
      },
    },
  },
  required: ["ideas"],
};

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "GEMINI_API_KEY is not set on the server." },
      { status: 500 },
    );
  }

  let body: { field?: string; difficulty?: string; technology?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const field = (body.field ?? "").trim().slice(0, 100);
  const difficulty = (body.difficulty ?? "").trim().slice(0, 50);
  const technology = (body.technology ?? "No preference").trim().slice(0, 100);
  if (!field || !difficulty) {
    return Response.json(
      { error: "field and difficulty are required." },
      { status: 400 },
    );
  }

  const prompt = `You are a senior solution architect helping students and developers pick buildable projects.
Generate 3 distinct, practical project ideas in the field of "${field}" at ${difficulty} difficulty level.
Preferred technology: ${technology}. If "No preference", choose a sensible modern stack per idea.
Each idea needs: a catchy title, a 1-2 sentence summary, 3-5 learning objectives, 5-8 concrete features,
a technology stack list (frontend, backend, database, hosting), and a phased project plan
(3-5 phases, each with 2-5 concrete tasks). Prefer ideas completable in 2-8 weeks at the given difficulty.`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema,
            temperature: 0.9,
          },
        }),
      },
    );

    if (!res.ok) {
      const detail = await res.text();
      console.error("Gemini API error", res.status, detail);
      return Response.json(
        { error: `Gemini API error (${res.status}). Try again shortly.` },
        { status: 502 },
      );
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      return Response.json(
        { error: "Gemini returned an empty response." },
        { status: 502 },
      );
    }
    return Response.json(JSON.parse(text));
  } catch (err) {
    console.error("Generation failed", err);
    return Response.json({ error: "Generation failed. Try again." }, { status: 500 });
  }
}
