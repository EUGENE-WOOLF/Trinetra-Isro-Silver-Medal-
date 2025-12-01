import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prompt = body.prompt ?? "";

    // --- Artificial delay for testing ---
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // ------------------------------------

    const mockResponse = {
      answer:
        "Soil analysis indicates mixed vegetation with moderate erosion risk.",

      graph: {
        title: "Land Composition Breakdown",
        segments: [
          { label: "Crops", value: 45, color: "#6ddf6d" },
          { label: "Grassland", value: 30, color: "#9be87d" },
          { label: "Dry Soil", value: 15, color: "#f5a742" },
          { label: "Eroded", value: 10, color: "#e57373" },
        ],
      },

      groundingData: null, // test null behaviour
    };

    return NextResponse.json(mockResponse);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Invalid request" }, { status: 500 });
  }
}
