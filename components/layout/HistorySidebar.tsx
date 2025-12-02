"use client";

import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import TextField from "@mui/material/TextField";
import Divider from "@mui/material/Divider";

import { useUIStore } from "@/stores/uiStore";
import { useSessionStore } from "@/stores/forHistory/sessionStore";

// 🚀 Placeholder (you will implement this next)
function loadSession(sessionId: string) {
  console.log("LOAD SESSION →", sessionId);
  // Implement Supabase restore logic later
}

export default function HistorySidebar() {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const closeSidebar = useUIStore((s) => s.closeSidebar);

  const sessions = useSessionStore((s) => s.sessions);

  return (
    <Drawer
      anchor="left"
      open={sidebarOpen}
      onClose={closeSidebar}
      PaperProps={{
        sx: {
          width: 320,
          background: "#0f1624",
          color: "#d1d5db",
          p: 2.5,
          borderRight: "1px solid #1f2937",
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography
          variant="body1"
          sx={{ fontWeight: 600, color: "#f3f4f6", fontSize: "1rem" }}
        >
          History
        </Typography>

        <IconButton
          size="small"
          onClick={closeSidebar}
          sx={{
            color: "#9ca3af",
            "&:hover": { color: "#f3f4f6", background: "#1d2533" },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Search */}
      <TextField
        placeholder="Search"
        fullWidth
        variant="outlined"
        size="small"
        sx={{
          input: {
            color: "#e5e7eb",
            fontSize: "0.85rem",
            py: 1,
          },
          mb: 2,
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
            "& fieldset": {
              borderColor: "#1e293b",
            },
            "&:hover fieldset": {
              borderColor: "#334155",
            },
          },
        }}
      />

      <Divider sx={{ opacity: 0.1, mb: 2 }} />

      {/* SESSION LIST */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {sessions.length === 0 && (
          <Typography sx={{ color: "#6b7280", fontSize: "0.9rem" }}>
            No history yet
          </Typography>
        )}

        {sessions.map((session) => (
          <Box
            key={session.id}
            onClick={() => loadSession(session.id)}
            sx={{
              background: "#1a2333",
              p: 1.5,
              borderRadius: "10px",
              cursor: "pointer",
              border: "1px solid #1f2937",
              transition: "0.2s",
              "&:hover": {
                background: "#1f2b3f",
                borderColor: "#334155",
              },
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.85rem",
                lineHeight: 1.4,
                color: "#d1d5db",
              }}
            >
              {session.title}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                display: "block",
                textAlign: "right",
                mt: 0.5,
                color: "#64748b",
                fontSize: "0.75rem",
              }}
            >
              {new Date(session.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </Typography>
          </Box>
        ))}
      </Box>
    </Drawer>
  );
}
