import { createClient } from "npm:@supabase/supabase-js@2.95.0";

const origin = Deno.env.get("APP_ORIGIN") ?? "null";
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...headers, "Content-Type": "application/json" } });
const QUESTS = [
  { id: "solve_one", title: "First Victory", description: "Complete one verified cloud crossword today.", target: 1, coins: 50, rank_points: 5 },
  { id: "solve_two", title: "Double Down", description: "Complete two verified cloud crosswords today.", target: 2, coins: 100, rank_points: 10 },
  { id: "no_hints", title: "Sharp Mind", description: "Complete a verified cloud crossword without hints.", target: 1, coins: 75, rank_points: 8 },
];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const requestOrigin = req.headers.get("Origin");
  const allowed = Deno.env.get("APP_ORIGIN");
  if (allowed && requestOrigin && requestOrigin !== allowed) return json({ error: "origin_not_allowed" }, 403);
  try {
    const url = Deno.env.get("SUPABASE_URL");
    const anon = Deno.env.get("SUPABASE_ANON_KEY");
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const auth = req.headers.get("Authorization");
    if (!url || !anon || !service) return json({ error: "server_not_configured" }, 503);
    if (!auth?.startsWith("Bearer ")) return json({ error: "unauthorized" }, 401);
    const userClient = createClient(url, anon, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user || !(user.email_confirmed_at || user.confirmed_at || user.app_metadata?.provider === "google")) {
      return json({ error: "verified_account_required" }, 401);
    }
    const body = await req.json();
    const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
    const today = new Date().toISOString().slice(0, 10);
    const start = today + "T00:00:00.000Z";
    if (body?.action === "get_quests") {
      const [{ data: attempts, error: attemptsError }, { data: claims, error: claimsError }] = await Promise.all([
        admin.from("puzzle_attempts").select("hints_used").eq("user_id", user.id).eq("verified", true).gte("created_at", start),
        admin.from("daily_quest_claims").select("quest_code").eq("user_id", user.id).eq("quest_date", today),
      ]);
      if (attemptsError || claimsError) return json({ error: "quest_read_failed" }, 500);
      const completed = attempts ?? [];
      const claimed = new Set((claims ?? []).map((row) => row.quest_code));
      const quests = QUESTS.map((q) => {
        const progress = q.id === "solve_one" ? Math.min(1, completed.length)
          : q.id === "solve_two" ? Math.min(2, completed.length)
          : Math.min(1, completed.some((a) => Number(a.hints_used) === 0) ? 1 : 0);
        return { ...q, progress, claimed: claimed.has(q.id) };
      });
      return json({ date: today, quests });
    }
    if (body?.action === "claim_quest") {
      const quest = QUESTS.find((q) => q.id === body?.quest_id);
      if (!quest) return json({ error: "unknown_quest" }, 400);
      const { data: attempts, error } = await admin.from("puzzle_attempts")
        .select("hints_used").eq("user_id", user.id).eq("verified", true).gte("created_at", start);
      if (error) return json({ error: "quest_progress_unavailable" }, 500);
      const rows = attempts ?? [];
      const progress = quest.id === "solve_one" ? rows.length
        : quest.id === "solve_two" ? rows.length
        : rows.some((a) => Number(a.hints_used) === 0) ? 1 : 0;
      if (progress < quest.target) return json({ error: "quest_not_completed" }, 409);
      const { data, error: claimError } = await admin.rpc("claim_daily_quest_reward", {
        p_user_id: user.id, p_quest_date: today, p_quest_code: quest.id,
      });
      if (claimError) return json({ error: "quest_claim_failed" }, 500);
      return json(data);
    }
    return json({ error: "unsupported_action" }, 400);
  } catch (error) {
    console.error("daily-quests failed", error instanceof Error ? error.message : "unknown");
    return json({ error: "internal_error" }, 500);
  }
});
