"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { Menu, Sprout, MessageSquare } from "lucide-react";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import { useUIStore } from "@/stores/uiStore";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MenuAppBar() {
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const pathname = usePathname();

  const isAgriChat = pathname.startsWith("/agrichat");

  return (
    <Box
      sx={{
        width: "100%",
        height: 54,
        px: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "transparent",
        position: "relative",
      }}
    >
      {/* LEFT SIDE — Hamburger */}
      <IconButton
        onClick={toggleSidebar}
        sx={{
          width: 36,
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
        <Menu size={18} color="#82aaff" strokeWidth={2.2} />
      </IconButton>

      {/* CENTER TITLE — TRINETRAI */}
      <Box
        sx={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          top: 16,
          pointerEvents: "none",
        }}
      >
        {/* <span
          style={{
            fontSize: "2.4rem",
            fontWeight: 800,
            letterSpacing: "0.12em",
            background: "linear-gradient(90deg, #60a5fa, #34d3ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontFamily: "Inter, sans-serif",
            textShadow:
              "0 0 12px rgba(52,211,255,0.25), 0 0 24px rgba(96,165,250,0.15)",
            padding: "4px 12px",
            borderRadius: "12px",
          }}
        >
          TRINETRA
        </span> */}
      </Box>

      {/* RIGHT SIDE */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        {/* Go to Map */}
        <Link href="/map" style={{ textDecoration: "none" }}>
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
            🗺 Go to Map
          </Button>
        </Link>

        {/* Chat Toggle */}
        <Link
          href={isAgriChat ? "/chat" : "/agrichat"}
          style={{ textDecoration: "none" }}
        >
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
              display: "flex",
              alignItems: "center",
              gap: 0.6,
              "&:hover": { background: "#1e293b" },
            }}
          >
            {isAgriChat ? (
              <>
                <MessageSquare size={16} /> Normal Chat
              </>
            ) : (
              <>
                <Sprout size={16} /> Agrichat
              </>
            )}
          </Button>
        </Link>

        {/* Avatar */}
        <Avatar
          src="https://api.dicebear.com/7.x/thumbs/svg?seed=Woolf"
          sx={{
            width: 34,
            height: 34,
            border: "2px solid #1e293b",
          }}
        />
      </Box>
    </Box>
  );
}
