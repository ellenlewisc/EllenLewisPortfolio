"use client";
import { useEffect, useRef } from "react";
import { Box } from "@mui/material";

// Fades content up once as it scrolls into view. Pass `delay` (ms) to stagger siblings.
export default function Reveal({ children, delay = 0, component = "div", sx }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Box ref={ref} component={component} className="reveal" style={{ transitionDelay: `${delay}ms` }} sx={sx}>
      {children}
    </Box>
  );
}
