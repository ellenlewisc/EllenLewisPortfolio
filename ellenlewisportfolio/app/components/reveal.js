"use client";
import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";

// Content stays visible until JS confirms it is below the fold, so slow hydration never hides it
export default function Reveal({ children, delay = 0, component = "div", sx }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState("static");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let firstCheck = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (firstCheck) {
          firstCheck = false;
          if (entry.isIntersecting) {
            observer.disconnect();
            return;
          }
          setPhase("armed");
          return;
        }
        if (entry.isIntersecting) {
          setPhase("visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const className = phase === "armed" ? "reveal" : phase === "visible" ? "reveal is-visible" : undefined;

  return (
    <Box ref={ref} component={component} className={className} style={{ transitionDelay: `${delay}ms` }} sx={sx}>
      {children}
    </Box>
  );
}
