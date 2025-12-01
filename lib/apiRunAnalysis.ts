import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";
export async function runAnalysis(prompt: string) {
  const store = useAnalysisStore.getState();

  store.setLoading(true);
  store.setError(null);

  try {
    const res = await fetch("/api/analysis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    if (!res.ok) throw new Error("Request failed");

    const data = await res.json();

    // IMPORTANT: Normalize dynamic API data
    store.setResult({
      answer: data.answer ?? null,
      graph: data.graph ?? null,
      groundingData: Array.isArray(data.groundingData)
        ? data.groundingData
        : null,
    });
  } catch (err: any) {
    store.setError(err.message || "Unknown error");
  } finally {
    store.setLoading(false);
  }
}
