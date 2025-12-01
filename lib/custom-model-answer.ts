export async function sendMessage(prompt: string) {
  const response = await fetch("/api/custom-model", {
    method: "POST",
    body: JSON.stringify({ prompt }),
  });

  const reader = response.body?.getReader();
  const decoder = new TextDecoder();

  let text = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    text += decoder.decode(value);
    console.log("chunk:", text);
  }
}
