import { createClient } from "npm:@supabase/supabase-js@2.95.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("APP_ORIGIN") ?? "null",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});
const sha256 = async (value: string) => {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const origin = req.headers.get("Origin");
  const allowedOrigin = Deno.env.get("APP_ORIGIN");
  if (allowedOrigin && origin && origin !== allowedOrigin) return json({ error: "origin_not_allowed" }, 403);

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const publishable = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !publishable || !serviceKey) return json({ error: "server_not_configured" }, 503);
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) return json({ error: "unauthorized" }, 401);

    const userClient = createClient(url, publishable, { global: { headers: { Authorization: authHeader } }, auth: { persistSession: false } });
    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) return json({ error: "unauthorized" }, 401);

    const body = await req.json();
    const { puzzle_id, elapsed_seconds, hints_used, answers, idempotency_key } = body ?? {};
    if (typeof puzzle_id !== "string" || !Array.isArray(answers) || answers.length < 1 || answers.length > 100 ||
        !answers.every((a: unknown) => typeof a === "string" && a.length <= 32) ||
        !Number.isInteger(elapsed_seconds) || elapsed_seconds < 1 || elapsed_seconds > 86400 ||
        !Number.isInteger(hints_used) || hints_used < 0 || hints_used > 100 ||
        typeof idempotency_key !== "string" || !/^[A-Za-z0-9_-]{12,100}$/.test(idempotency_key)) {
      return json({ error: "invalid_attempt_payload" }, 400);
    }

    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: puzzle, error: puzzleError } = await admin.from("puzzles")
      .select("id,answer_hash,published").eq("id", puzzle_id).eq("published", true).maybeSingle();
    if (puzzleError || !puzzle) return json({ error: "puzzle_unavailable" }, 404);

    // Puzzle publisher must hash JSON.stringify(canonicalAnswers), with uppercase trimmed answers.
    const canonicalAnswers = answers.map((a: string) => a.trim().toUpperCase());
    const submittedHash = await sha256(JSON.stringify(canonicalAnswers));
    if (submittedHash !== puzzle.answer_hash) return json({ error: "answers_not_verified" }, 422);

    const score = Math.max(10, Math.min(100000, 1000 - elapsed_seconds - hints_used * 50));
    const { data: reward, error: rewardError } = await admin.rpc("award_verified_puzzle", {
      p_user_id: user.id,
      p_puzzle_id: puzzle.id,
      p_elapsed_seconds: elapsed_seconds,
      p_hints_used: hints_used,
      p_score: score,
      p_idempotency_key: idempotency_key,
    });
    if (rewardError) {
      console.error("award_verified_puzzle failed", rewardError.message);
      return json({ error: "reward_processing_failed" }, 500);
    }
    return json(reward);
  } catch (error) {
    console.error("submit-puzzle failed", error instanceof Error ? error.message : "unknown");
    return json({ error: "internal_error" }, 500);
  }
});
