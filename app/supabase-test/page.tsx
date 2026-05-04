import { supabase } from "@/lib/supabaseClient";

export default async function SupabaseTestPage() {
  const { data, error } = await supabase
    .from("papers")
    .select("*")
    .limit(5);

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Supabase Test</h1>

      {error ? (
        <>
          <h2 style={{ color: "red" }}>Error</h2>
          <pre>{JSON.stringify(error, null, 2)}</pre>
        </>
      ) : (
        <>
          <h2>Data</h2>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </>
      )}
    </main>
  );
}
