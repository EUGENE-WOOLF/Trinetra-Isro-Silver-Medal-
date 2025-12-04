"use client";

import MenuAppBar from "@/components/layout/topbar";
import HistorySidebar from "@/components/layout/HistorySidebar";
import Box from "@mui/material/Box";

export default function AgriChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(135deg, #0b1e13, #0f2917 60%, #132d18)",
        color: "#e7fbe8",
      }}
    >
      {/* Top Navbar */}
      <MenuAppBar />

      {/* Sidebar */}
      <HistorySidebar />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflowY: "auto",
          px: 1.5,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
