"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { Menu } from "lucide-react";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import { useUIStore } from "@/stores/uiStore";

export default function MenuAppBar() {
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);

  return (
    <Box
      sx={{
        width: "100%",
        height: 56, // 🔥 professional navbar height
        px: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "transparent",
      }}
    >
      {/* LEFT SIDE — Hamburger */}
      <IconButton
        onClick={toggleSidebar}
        sx={{
          width: 36, // 🔥 smaller button
          height: 36,
          background: "#162133",
          borderRadius: "10px",
          border: "1px solid #1e293b",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          "&:hover": { background: "#1e293b" },
        }}
      >
        <Menu size={18} color="#82aaff" strokeWidth={2.2} />{" "}
        {/* 🔥 smaller icon */}
      </IconButton>

      {/* RIGHT SIDE */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        {/* Go to Map */}
        <Button
          sx={{
            textTransform: "none",
            color: "#82aaff",
            fontSize: "0.8rem", // 🔥 smaller text
            borderRadius: "10px",
            px: 1.8,
            py: 0.6, // 🔥 smaller height
            border: "1px solid #1e293b",
            height: 32,
            minWidth: "auto",
            "&:hover": { background: "#1e293b" },
          }}
        >
          🗺 Go to Map
        </Button>

        {/* Upload */}
        <Button
          sx={{
            textTransform: "none",
            color: "#82aaff",
            fontSize: "0.8rem",
            borderRadius: "10px",
            px: 1.8,
            py: 0.6,
            border: "1px solid #1e293b",
            height: 32,
            minWidth: "auto",
            "&:hover": { background: "#1e293b" },
          }}
        >
          ⬆ Upload New
        </Button>

        {/* Avatar */}
        <Avatar
          src="https://api.dicebear.com/7.x/thumbs/svg?seed=Woolf"
          sx={{
            width: 34, // 🔥 clean professional avatar size
            height: 34,
            border: "2px solid #1e293b",
          }}
        />
      </Box>
    </Box>
  );
}
