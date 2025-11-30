// src/lib/api/ground.ts
export async function ground(instruction: string, imageId: string) {
  const res = await fetch("/api/ground", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ instruction, imageId }),
  });

  if (!res.ok) throw new Error("Grounding failed");
  return res.json();
}
