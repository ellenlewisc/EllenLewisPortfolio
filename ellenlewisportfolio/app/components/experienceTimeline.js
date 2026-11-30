"use client";
import { useState } from "react";
import { Box, Typography } from "@mui/material";
import TechList from "./techList";

function jobKey(job) {
  return `${job.company}-${job.role}`;
}

function ToggleMark({ open }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "relative",
        width: 14,
        height: 14,
        flexShrink: 0,
        mt: "0.45em",
        "&::before, &::after": {
          content: '""',
          position: "absolute",
          left: 0,
          top: 6,
          width: 14,
          height: 2,
          bgcolor: "currentColor",
          transition: "transform 350ms var(--ease)",
        },
        "&::after": { transform: open ? "rotate(0deg)" : "rotate(90deg)" },
        "@media (prefers-reduced-motion: reduce)": { "&::before, &::after": { transition: "none" } },
      }}
    />
  );
}

export default function ExperienceTimeline({ jobs }) {
  const current = jobs.find((job) => job.dates.includes("Present")) ?? jobs[0];
  const [openKey, setOpenKey] = useState(jobKey(current));

  return (
    <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0, borderTop: 1, borderColor: "primary.main" }}>
      {jobs.map((job) => {
        const key = jobKey(job);
        const isOpen = key === openKey;
        const hasDetail = job.points.length > 0 || job.tech.length > 0;
        const panelId = `job-${key.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;

        return (
          <Box component="li" key={key} sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Box
              component={hasDetail ? "button" : "div"}
              type={hasDetail ? "button" : undefined}
              onClick={hasDetail ? () => setOpenKey(isOpen ? null : key) : undefined}
              aria-expanded={hasDetail ? isOpen : undefined}
              aria-controls={hasDetail ? panelId : undefined}
              sx={{
                all: "unset",
                boxSizing: "border-box",
                width: "100%",
                display: "grid",
                gridTemplateColumns: { xs: "1fr auto", md: "200px 1fr auto" },
                columnGap: { xs: 2, md: 4 },
                rowGap: 0.5,
                alignItems: "start",
                py: { xs: 2.5, md: 3.25 },
                cursor: hasDetail ? "pointer" : "default",
                "&:focus-visible": { outline: "2px solid", outlineColor: "secondary.main", outlineOffset: 4 },
                "&:hover .job-role": hasDetail ? { color: "secondary.main" } : {},
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  gridColumn: { xs: "1 / 2", md: "1 / 2" },
                  gridRow: { xs: 2, md: 1 },
                  color: "text.secondary",
                  fontVariantNumeric: "tabular-nums",
                  pt: { md: "0.4em" },
                }}
              >
                {job.dates}
                {job.dates.includes("Present") && (
                  <Box component="span" sx={{ ml: 1, color: "secondary.main", fontWeight: 600 }}>
                    Now
                  </Box>
                )}
              </Typography>

              <Box sx={{ gridColumn: { xs: "1 / 2", md: "2 / 3" }, gridRow: 1 }}>
                <Typography
                  className="job-role"
                  component="h3"
                  sx={{
                    fontFamily: "var(--font-display), sans-serif",
                    fontWeight: 700,
                    fontSize: { xs: "1.35rem", md: "1.6rem" },
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                    transition: "color 250ms var(--ease)",
                  }}
                >
                  {job.role}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {job.company.replaceAll("-", "‑")}, {job.location}
                </Typography>
              </Box>

              <Box sx={{ gridColumn: { xs: "2 / 3", md: "3 / 4" }, gridRow: 1, color: "text.primary", pt: { md: "0.35em" } }}>
                {hasDetail && <ToggleMark open={isOpen} />}
              </Box>
            </Box>

            {hasDetail && (
              <Box
                id={panelId}
                role="region"
                aria-label={`${job.role} highlights`}
                sx={{
                  display: "grid",
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  transition: "grid-template-rows 450ms var(--ease)",
                  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                }}
              >
                <Box sx={{ overflow: "hidden", visibility: isOpen ? "visible" : "hidden", transition: "visibility 450ms" }}>
                  <Box sx={{ pl: { md: "232px" }, pr: { md: 6 }, pb: { xs: 3, md: 4 } }}>
                    {job.points.length > 0 && (
                      <Box component="ul" sx={{ m: 0, pl: 2.25, color: "text.secondary", maxWidth: 720 }}>
                        {job.points.map((point) => (
                          <Typography component="li" key={point} sx={{ lineHeight: 1.7, mb: 1, "&::marker": { color: "#a35d66" } }}>
                            {point}
                          </Typography>
                        ))}
                      </Box>
                    )}
                    <TechList items={job.tech} />
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
}
