import { Box } from "@mui/material";

// Wipes its child up into view as it scrolls in; the animation lives in `.reveal` in globals.css
export default function Reveal({ children, component = "div", sx }) {
  return (
    <Box component={component} className="reveal" sx={sx}>
      {children}
    </Box>
  );
}
