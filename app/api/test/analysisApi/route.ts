import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prompt = body.prompt ?? "";

    // --- Artificial delay for testing ---
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // ------------------------------------
    const mockGroundingData_1 = [
      {
        windTurbines: [
          {
            id: "turbine_01",
            category: "wind_turbine",
            center: { x: 140, y: 180 },
            size: { width: 70, height: 140 },
            angle: 3,
            score: 0.95,
          },
          {
            id: "turbine_02",
            category: "wind_turbine",
            center: { x: 210, y: 260 },
            size: { width: 65, height: 135 },
            angle: -2,
            score: 0.92,
          },
        ],

        solarPanels: [
          {
            id: "solar_01",
            category: "solar_panel_block",
            center: { x: 450, y: 330 },
            size: { width: 200, height: 80 },
            angle: 7,
            score: 0.94,
          },
          {
            id: "solar_02",
            category: "solar_panel_block",
            center: { x: 530, y: 380 },
            size: { width: 180, height: 70 },
            angle: -4,
            score: 0.9,
          },
        ],
      },
    ];

    const sampleMockResponse = {
      answer:
        "Vegetation density is high in the north-west region, with moderate barren land patches near the eastern side. Consider soil moisture mapping for better irrigation planning.",

      graph: {
        title: "Land Composition Breakdown",
        segments: [
          { label: "Crops", value: 45, color: "#6ddf6d" },
          { label: "Grassland", value: 30, color: "#9be87d" },
          { label: "Dry Soil", value: 15, color: "" },
          { label: "Eroded", value: 10, color: "" },
        ],
      },

      groundingData: mockGroundingData_1,
    };

    const mockResponse = {
      answer:
        "Soil analysis indicates mixed vegetation with moderate erosion risk.",

      graph: {
        title: "Land Composition Breakdown",
        segments: [
          { label: "Crops", value: 45, color: "#6ddf6d" },
          { label: "Grassland", value: 30, color: "#9be87d" },
          { label: "Dry Soil", value: 15, color: "" },
          { label: "Eroded", value: 10, color: "" },
        ],
      },

      groundingData: null, // test null behaviour
    };

    return NextResponse.json(sampleMockResponse);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Invalid request" }, { status: 500 });
  }
}
