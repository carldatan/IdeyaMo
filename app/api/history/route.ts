function supabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return {
    rest: `${url.replace(/\/$/, "")}/rest/v1/ideas`,
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "application/json",
    },
  };
}

export async function GET() {
  const cfg = supabaseConfig();
  if (!cfg) return Response.json({ ideas: [] });

  const res = await fetch(
    `${cfg.rest}?select=*&order=created_at.desc&limit=20`,
    { headers: cfg.headers, cache: "no-store" },
  );
  if (!res.ok) {
    console.error("Supabase read error", res.status, await res.text());
    return Response.json({ ideas: [] });
  }
  return Response.json({ ideas: await res.json() });
}

export async function POST(request: Request) {
  const cfg = supabaseConfig();
  if (!cfg) {
    return Response.json(
      { error: "History is not configured (Supabase env missing)." },
      { status: 503 },
    );
  }

  let body: { field?: string; difficulty?: string; technology?: string; result?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  if (!body.field || !body.difficulty || !body.result) {
    return Response.json(
      { error: "field, difficulty and result are required." },
      { status: 400 },
    );
  }

  const res = await fetch(cfg.rest, {
    method: "POST",
    headers: { ...cfg.headers, Prefer: "return=minimal" },
    body: JSON.stringify({
      field: String(body.field).slice(0, 100),
      difficulty: String(body.difficulty).slice(0, 50),
      technology: String(body.technology ?? "No preference").slice(0, 100),
      result: body.result,
    }),
  });
  if (!res.ok) {
    console.error("Supabase insert error", res.status, await res.text());
    return Response.json({ error: "Could not save to history." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
