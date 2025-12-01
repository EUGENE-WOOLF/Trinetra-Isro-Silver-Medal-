import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";

export async function runAnalysis(payload: any) {
  const store = useAnalysisStore.getState();

  store.setLoading(true);
  store.setError(null);

  try {
    const res = await fetch("/api/test/analysisApi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Request failed");

    const data = await res.json();

    // FIX: flatten groundingData array → single object
    const normalizedGrounding =
      Array.isArray(data.groundingData) && data.groundingData.length > 0
        ? data.groundingData[0]
        : null;

    store.setResult({
      answer: data.answer ?? null,
      graph: data.graph ?? null,
      groundingData: normalizedGrounding,
    });
  } catch (err: any) {
    console.error("❌ runAnalysis error:", err);
    store.setError(err.message || "Unknown error");
  } finally {
    store.setLoading(false);
  }
}
