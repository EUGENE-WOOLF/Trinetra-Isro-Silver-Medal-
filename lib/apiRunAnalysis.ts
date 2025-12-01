import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";

export async function runAnalysis(payload: { prompt: string; fileData: any }) {
  const store = useAnalysisStore.getState();

  store.setLoading(true);
  store.setError(null);

  try {
    const res = await fetch("/api/test/analysisApi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload), // ⬅ SEND full object
    });

    if (!res.ok) throw new Error("Request failed");

    const data = await res.json();

    // Debug log (optional)
    console.log("📥 Backend Response:", data);

    store.setResult({
      answer: data.answer ?? null,
      graph: data.graph ?? null,
      groundingData: Array.isArray(data.groundingData)
        ? data.groundingData
        : null,
    });
  } catch (err: any) {
    console.error("❌ runAnalysis error:", err);
    store.setError(err.message || "Unknown error");
  } finally {
    store.setLoading(false);
  }
}
