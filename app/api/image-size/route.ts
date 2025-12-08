import { NextResponse } from "next/server";
import probe from "probe-image-size";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "Missing url" }, { status: 400 });
  }

  try {
    const result = await probe(url);

    return NextResponse.json({
      width: result.width,
      height: result.height,
    });
  } catch (err) {
    console.error("image-size-error:", err);
    return NextResponse.json(
      { error: "Failed to read image size" },
      { status: 500 }
    );
  }
}
