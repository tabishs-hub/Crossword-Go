import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.95.0";

const allowedOrigin = Deno.env.get("APP_ORIGIN");
const corsHeaders = {
  "Access-Control-Allow-Origin": allowedOrigin ?? "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin"
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const origin = req.headers.get("Origin");
  if (allowedOrigin && origin && origin !== allowedOrigin) return json({ error: "origin_not_allowed" }, 403);

  try {
    // Hard stop: do not send requests to Gemini until the owner confirms the
    // API key's Google AI Studio project is on the Free Tier.
    if (Deno.env.get("AI_CROSSWORD_FREE_TIER_ONLY") !== "true") {
      return json({ error: "free_tier_not_confirmed" }, 403);
    }
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const geminiKey = Deno.env.get("GEMINI_API_KEY");
    if (!supabaseUrl || !anonKey || !serviceKey || !geminiKey) return json({ error: "server_not_configured" }, 503);

    const authorization = req.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) return json({ error: "unauthorized" }, 401);
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false }
    });
    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user || !user.email_confirmed_at) return json({ error: "verified_account_required" }, 401);

    const body = await req.json().catch(() => ({}));
    const topics = ["all","space","nature","fantasy","technology","science","geography","pakistan","history","music","movies","sports","food"];
    const difficulties = ["mixed","easy","medium","hard"];
    const topic = topics.includes(body.topic) ? body.topic : "all";
    const difficulty = difficulties.includes(body.difficulty) ? body.difficulty : "mixed";
    const playerSeed = String(body.playerSeed || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80) || user.id.slice(0, 12);
    const generationNonce = String(body.generationNonce || crypto.randomUUID()).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
    const playerLevel = Math.max(1, Math.min(9999, Number(body.playerLevel) || 1));
    const recentAnswers = Array.isArray(body.recentAnswers)
      ? [...new Set(body.recentAnswers.map((word: unknown) => String(word || "").toUpperCase().replace(/[^A-Z]/g, "")).filter((word: string) => word.length >= 3 && word.length <= 10))].slice(-90)
      : [];
    const recentPuzzleSets = Array.isArray(body.recentPuzzleSets)
      ? body.recentPuzzleSets.filter((set: unknown) => typeof set === "string").slice(-12).map((set: string) => set.slice(0, 600))
      : [];

    const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: quota, error: quotaError } = await admin.rpc("consume_ai_generation_quota", { p_user_id: user.id });
    if (quotaError) {
      console.error("AI quota check failed", quotaError.message);
      return json({ error: "quota_check_failed" }, 503);
    }
    if (!quota) return json({ error: "daily_ai_limit_reached" }, 429);

    const recentWordBlock = recentAnswers.length ? recentAnswers.join(", ") : "none";
    const recentSetBlock = recentPuzzleSets.length ? recentPuzzleSets.join("\\n") : "none";
    const prompt = `Create a fresh, high-quality crossword word bank for one player.
Topic: ${topic}. Difficulty: ${difficulty}. Player level: ${playerLevel}.
Player variation seed: ${playerSeed}. Unique generation nonce: ${generationNonce}.
Previously used answers for this player (avoid every one): ${recentWordBlock}.
Previously used answer-set signatures (do not recreate these combinations): ${recentSetBlock}.
Return ONLY JSON: {"words":[{"answer":"...","clue":"..."}]}.
Return 18 distinct common English answers, uppercase A-Z only, each 3-10 letters.
At least 14 answers must be new relative to the excluded list. Never return an excluded answer unless it is impossible; prefer different valid words.
Every clue must be accurate, unambiguous, concise, and solvable from general knowledge.
No proper nouns, trademarks, obscure trivia, offensive content, abbreviations, or duplicate answers.
Difficulty: easy uses common words; medium uses moderately familiar vocabulary; hard uses challenging but fair vocabulary.
Use the seed and nonce to vary vocabulary selection and clue phrasing between generations. Do not repeat a previous set.
Do not include numbering, markdown, explanations, or extra keys.`;

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": geminiKey },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.9, maxOutputTokens: 1200, responseMimeType: "application/json" }
      }),
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error("Gemini crossword generation failed", response.status, detail.slice(0, 300));
      if (response.status === 429) return json({ error: "free_quota_exhausted" }, 429);
      return json({ error: "ai_provider_unavailable" }, 502);
    }
    const payload = await response.json();
    const raw = payload?.candidates?.[0]?.content?.parts?.map((part: any) => part.text || "").join("").trim();
    if (!raw) return json({ error: "empty_ai_reply" }, 502);
    let parsed: any;
    try { parsed = JSON.parse(raw); } catch { return json({ error: "invalid_ai_json" }, 502); }
    if (!Array.isArray(parsed.words)) return json({ error: "invalid_ai_output" }, 502);

    const seen = new Set<string>();
    const words = parsed.words.map((item: any) => ({
      answer: String(item?.answer || "").toUpperCase().replace(/[^A-Z]/g, ""),
      clue: String(item?.clue || "").trim().slice(0, 140)
    })).filter((item: any) => {
      if (item.answer.length < 3 || item.answer.length > 10 || item.clue.length < 8 || seen.has(item.answer)) return false;
      if (recentAnswers.includes(item.answer)) return false;
      seen.add(item.answer);
      return true;
    }).slice(0, 18);
    if (words.length < 12) return json({ error: "ai_output_failed_validation" }, 502);
    return json({ words, remainingToday: Math.max(0, 3 - Number(quota)) });
  } catch (error) {
    console.error("generate-crossword failed", error instanceof Error ? error.message : "unknown");
    return json({ error: "internal_error" }, 500);
  }
});