"use client";

import MenuAppBar from "@/components/layout/topbar";
import HistorySidebar from "@/components/layout/HistorySidebar";
import Box from "@mui/material/Box";

export default function MainLayout({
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
        background: "#0d1117",
        color: "white",
      }}
    >
      {/* Top Navbar */}
      <MenuAppBar />

      {/* Sidebar Drawer */}
      <HistorySidebar />

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflowY: "auto",
          p: 3,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
