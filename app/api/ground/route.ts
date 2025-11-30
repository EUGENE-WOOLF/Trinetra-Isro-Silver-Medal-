// export async function POST(req: Request) {
//   const { instruction, imageId } = await req.json();

//   // 1. Fetch image (from Supabase, S3, local, etc.)
//   const imageBuffer = await getImage(imageId);

//   // 2. Build prompt for your AI model
//   const prompt = `
//     You are a grounding model.
//     Instruction: ${instruction}.
//     Return results in JSON:
//     { planes: [ { center_x, center_y, width, height, angle }, ... ] }
//   `;

//   // 3. Call the model
//   const raw = await callToModel(prompt, imageBuffer);

//   // 4. Normalize
//   const detections = normalize(raw);

//   // 5. Send to frontend
//   return Response.json({ imageId, detections });
// }
