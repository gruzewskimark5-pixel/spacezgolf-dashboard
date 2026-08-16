import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Bolt Optimization: Global cache for leaderboard to prevent O(n log n) sorting on every request
let cachedLeaderboard: any[] | null = null;

async function getProcessedLeaderboard(supabase: any, forceRefresh = false) {
  if (!forceRefresh && cachedLeaderboard) {
    return cachedLeaderboard;
  }

  const { data, error: fetchError } = await supabase
    .from("vitals")
    .select("*")
    .order("efficiency_coefficient", { ascending: false });

  if (fetchError) throw fetchError;

  const leaderboard = (data || []).map((row: any) => ({
    rank: 0,
    module: row.source_module,
    // ⚡ Bolt Optimization: Replace Number(val.toFixed(n)) with Math.round(val * 10^n) / 10^n to avoid string allocation overhead
    dominanceIndex: Math.round(
      (Number(row.efficiency_coefficient) * 40 +
        Number(row.zscore) * 30 +
        (row.signal_status === "green" ? 30 : row.signal_status === "yellow" ? 15 : 0)) * 100
    ) / 100,
    efficiency: Number(row.efficiency_coefficient),
    zscore: Number(row.zscore),
    signal: row.signal_status,
  }));

  leaderboard.sort((a: any, b: any) => b.dominanceIndex - a.dominanceIndex);
  leaderboard.forEach((item: any, i: number) => (item.rank = i + 1));

  cachedLeaderboard = leaderboard;
  return leaderboard;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  try {
    if (req.method === "POST") {
      const body = await req.json();
      const vitalsArray = Array.isArray(body) ? body : [body];

      // ⚡ Bolt Optimization: Batch database upserts to reduce round-trips from O(n) to O(1)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const upsertBatch = vitalsArray.map((v: any) => ({
        source_module: v.source_module,
        efficiency_coefficient: v.efficiency_coefficient,
        zscore: v.domain_kpis?.zscore ?? 0,
        signal_status: v.signal_status,
        system_timestamp: v.system_timestamp,
      }));

      const { error } = await supabase.from("vitals").upsert(
        upsertBatch,
        { onConflict: "source_module" }
      );
      if (error) throw error;

      // Return ranked leaderboard
      const leaderboard = await getProcessedLeaderboard(supabase, true);

      return new Response(JSON.stringify(leaderboard), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (req.method === "GET") {
      const leaderboard = await getProcessedLeaderboard(supabase);

      return new Response(JSON.stringify(leaderboard), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
