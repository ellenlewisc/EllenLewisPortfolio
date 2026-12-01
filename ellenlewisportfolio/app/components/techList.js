import { Typography } from "@mui/material";

export default function TechList({ items, sx }) {
  if (!items.length) return null;

  return (
    <Typography
      component="p"
      variant="body2"
      sx={{ mt: 2, color: "text.secondary", fontWeight: 500, letterSpacing: "0.01em", ...sx }}
    >
      {items.join(", ")}
    </Typography>
  );
}
