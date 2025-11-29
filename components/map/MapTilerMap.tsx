"use client";

import { useEffect, useRef } from "react";
import { Map as MTMap, config as maptilerConfig } from "@maptiler/sdk";
import "@maptiler/sdk/dist/maptiler-sdk.css";

export default function MapContainer() {
  const mapContainer = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    maptilerConfig.apiKey = process.env.NEXT_PUBLIC_MAPTILER_KEY!;

    const map = new MTMap({
      container: mapContainer.current,
      style: "satellite",
      center: [77.209, 28.6139],
      zoom: 15,
    });

    return () => map.remove();
  }, []);

  return <div ref={mapContainer} className="w-full h-full"></div>;
}
