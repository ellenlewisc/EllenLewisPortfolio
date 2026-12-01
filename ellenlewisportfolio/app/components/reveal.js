"use client";
import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";

// Wipes content into view once as it scrolls in; styled by `.reveal` in globals.css.
export default function Reveal({ children, delay = 0, component = "div", sx }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      component={component}
      className={visible ? "reveal is-visible" : "reveal"}
      style={{ transitionDelay: `${delay}ms` }}
      sx={sx}
    >
      {children}
    </Box>
  );
}
