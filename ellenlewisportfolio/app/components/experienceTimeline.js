"use client";
import { useEffect, useRef, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import SpaRoundedIcon from "@mui/icons-material/SpaRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";

const timelineIcons = {
  code: CodeRoundedIcon,
  flight: FlightTakeoffRoundedIcon,
  school: SchoolRoundedIcon,
  rocket: RocketLaunchRoundedIcon,
  leaf: SpaRoundedIcon,
  degree: WorkspacePremiumRoundedIcon,
};

const columnGapPx = 32;
const nodeSizePx = 56;

const editor = {
  frame: "#f6efed",
  surface: "#ffffff",
  rule: "#ece3e0",
  dot: "#dccfcb",
  text: "#3d2c29",
  dim: "#76625e",
  gutter: "#bba9a5",
  heading: "#a35d66",
  dash: "#a35d66",
  key: "#94631f",
  string: "#3c7548",
  tabIdle: "#76625e",
  tabActive: "#2a1d1b",
};

function jobKey(job) {
  return `${job.company}-${job.role}`;
}

function timelineOrg(job) {
  const name = job.company.split(",")[0];
  return job.note ? `${name}, ${job.note}` : name;
}

function codeLines(job) {
  return [
    { kind: "heading", text: `# ${job.role}` },
    { kind: "meta", text: `${job.company}${job.note ? ` (${job.note})` : ""}, ${job.location}  ·  ${job.dates}` },
    { kind: "blank" },
    ...job.points.map((text) => ({ kind: "point", text })),
    ...(job.tech.length ? [{ kind: "blank" }, { kind: "tech", tech: job.tech }] : []),
  ];
}

function LineContent({ line }) {
  if (line.kind === "heading") return <Box component="span" sx={{ color: editor.heading, fontWeight: 600 }}>{line.text}</Box>;
  if (line.kind === "meta") return <Box component="span" sx={{ color: editor.dim }}>{line.text}</Box>;
  if (line.kind === "point") {
    return (
      <>
        <Box component="span" aria-hidden="true" sx={{ color: editor.dash }}>- </Box>
        {line.text}
      </>
    );
  }
  if (line.kind === "tech") {
    return (
      <>
        <Box component="span" sx={{ color: editor.key }}>tech</Box>: [
        {line.tech.map((item, index) => (
          <span key={item}>
            {index > 0 && ", "}
            <Box component="span" sx={{ color: editor.string }}>{item}</Box>
          </span>
        ))}
        ]
      </>
    );
  }
  return " ";
}

function CodeBlock({ job }) {
  return (
    <Box role="region" aria-label={`${job.role} highlights`} sx={{ py: { xs: 2, md: 2.75 } }}>
      {codeLines(job).map((line, index) => (
        <Box
          key={index}
          sx={{ display: "grid", gridTemplateColumns: { xs: "34px minmax(0, 1fr)", md: "52px minmax(0, 1fr)" } }}
        >
          <Box component="span" aria-hidden="true" sx={{ color: editor.gutter, textAlign: "right", pr: { xs: 1.25, md: 2.25 }, userSelect: "none" }}>
            {index + 1}
          </Box>
          <Box
            component="span"
            sx={{
              pr: { xs: 2, md: 3 },
              whiteSpace: "pre-wrap",
              ...(line.kind === "point" && { pl: "2ch", textIndent: "-2ch" }),
            }}
          >
            <LineContent line={line} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}

// Every job's code shares one grid cell so the editor keeps the tallest job's height
function EditorWindow({ jobs, selectedKey, onSelect, stackAll }) {
  const shown = stackAll ? jobs : jobs.filter((job) => jobKey(job) === selectedKey);
  const stripRef = useRef(null);

  // Scrolls only the tab strip sideways; scrollIntoView would also scroll the page
  useEffect(() => {
    const strip = stripRef.current;
    const tab = strip?.querySelector('[aria-pressed="true"]');
    if (tab && strip.scrollWidth > strip.clientWidth) strip.scrollLeft = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
  }, [selectedKey]);

  return (
    <Box>
      <Box
        sx={{
          borderRadius: { xs: "12px", md: "16px" },
          overflow: "hidden",
          border: `1px solid ${editor.rule}`,
          bgcolor: editor.surface,
          color: editor.text,
          fontFamily: "var(--font-mono), ui-monospace, Consolas, monospace",
          fontSize: { xs: "0.78rem", md: "0.9rem" },
          lineHeight: 1.75,
          boxShadow: "0 30px 60px -36px rgba(42,29,27,0.28)",
        }}
      >
        <Box aria-hidden="true" sx={{ display: "flex", gap: 1, px: 2, py: 1.5, bgcolor: editor.frame }}>
          {[0, 1, 2].map((dot) => (
            <Box key={dot} sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: editor.dot }} />
          ))}
        </Box>

        <Box ref={stripRef} sx={{ position: "relative", display: "flex", overflowX: "auto", bgcolor: editor.frame, borderBottom: `1px solid ${editor.rule}`, scrollbarWidth: "none" }}>
          {jobs.map((job) => {
            const key = jobKey(job);
            const isSelected = key === selectedKey;

            return (
              <Box
                key={key}
                component="button"
                type="button"
                onClick={() => onSelect(key)}
                aria-pressed={isSelected}
                aria-label={`${job.file}: ${job.role} at ${job.company}`}
                sx={{
                  all: "unset",
                  cursor: "pointer",
                  flexShrink: 0,
                  px: { xs: 1.75, md: 2.25 },
                  py: 1.25,
                  fontSize: { xs: "0.72rem", md: "0.78rem" },
                  whiteSpace: "nowrap",
                  color: isSelected ? editor.tabActive : editor.tabIdle,
                  fontWeight: isSelected ? 600 : 400,
                  bgcolor: isSelected ? editor.surface : "transparent",
                  boxShadow: isSelected ? "inset 0 2px 0 #a35d66" : "none",
                  borderRight: `1px solid ${editor.rule}`,
                  transition: "color 150ms var(--ease), background-color 150ms var(--ease)",
                  "@media (hover: hover) and (pointer: fine)": { "&:hover": { color: editor.tabActive } },
                  "&:focus-visible": { outline: "2px solid #a35d66", outlineOffset: -2 },
                }}
              >
                {job.file}
              </Box>
            );
          })}
        </Box>

        <Box sx={{ display: "grid" }}>
          {shown.map((job) => {
            const key = jobKey(job);
            const isSelected = key === selectedKey;

            return (
              <Box
                key={`${key}-${isSelected}`}
                className={isSelected ? "enter" : undefined}
                sx={{ gridArea: "1 / 1", visibility: isSelected ? "visible" : "hidden" }}
              >
                <CodeBlock job={job} />
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}

export default function ExperienceTimeline({ jobs }) {
  const current = jobs.find((job) => job.dates.includes("Present")) ?? jobs[jobs.length - 1];
  const [selectedKey, setSelectedKey] = useState(jobKey(current));
  const mobileEditorRef = useRef(null);
  const followEditor = useRef(false);

  // On mobile the editor moves under the newly chosen job, so keep it on screen after a tab tap
  useEffect(() => {
    if (!followEditor.current) return;
    followEditor.current = false;
    mobileEditorRef.current?.scrollIntoView({ block: "nearest" });
  }, [selectedKey]);

  const selectFromMobileEditor = (key) => {
    followEditor.current = true;
    setSelectedKey(key);
  };

  const columnWidth = `(100% - ${(jobs.length - 1) * columnGapPx}px) / ${jobs.length}`;

  return (
    <>
      <Box
        component="ol"
        sx={{
          listStyle: "none",
          p: 0,
          m: 0,
          position: "relative",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: `repeat(${jobs.length}, 1fr)` },
          gridTemplateRows: { md: "repeat(4, auto)" },
          columnGap: `${columnGapPx}px`,
          "&::before": {
            content: '""',
            position: "absolute",
            bgcolor: "divider",
            backgroundImage: { md: "linear-gradient(90deg, #e3c4c7 0%, #a35d66 100%)" },
            top: { xs: nodeSizePx / 2, md: nodeSizePx / 2 - 1 },
            bottom: { xs: nodeSizePx / 2, md: "auto" },
            left: { xs: nodeSizePx / 2 - 1, md: nodeSizePx / 2 },
            right: { md: `calc(${columnWidth} - ${nodeSizePx / 2}px)` },
            width: { xs: 2, md: "auto" },
            height: { md: 2 },
          },
        }}
      >
        {jobs.map((job) => {
          const Icon = timelineIcons[job.icon];
          const key = jobKey(job);
          const isSelected = key === selectedKey;

          return (
            <Box
              component="li"
              key={key}
              sx={{
                position: "relative",
                minWidth: 0,
                pl: { xs: 9, md: 0 },
                pb: { xs: 3.5, md: 0 },
                "&:last-of-type": { pb: 0 },
                display: { md: "grid" },
                gridRow: { md: "span 4" },
                gridTemplateRows: { md: "subgrid" },
              }}
            >
              <Box
                component="button"
                type="button"
                onClick={() => setSelectedKey(key)}
                aria-pressed={isSelected}
                sx={{
                  all: "unset",
                  display: { xs: "block", md: "grid" },
                  gridRow: { md: "span 4" },
                  gridTemplateRows: { md: "subgrid" },
                  alignItems: "start",
                  width: "100%",
                  minHeight: { xs: nodeSizePx, md: 0 },
                  cursor: "pointer",
                  borderRadius: 2,
                  "&:focus-visible": { outline: "2px solid", outlineColor: "secondary.main", outlineOffset: 4 },
                  "@media (hover: hover) and (pointer: fine)": {
                    "&:hover .timeline-node": { transform: "scale(1.08) rotate(-6deg)" },
                    "&:hover .timeline-role": { color: "secondary.main" },
                  },
                  "&:active .timeline-node": { transform: "scale(0.95)" },
                }}
              >
                <Box
                  className="timeline-node"
                  aria-hidden="true"
                  sx={{
                    position: { xs: "absolute", md: "relative" },
                    left: { xs: 0 },
                    top: { xs: 0 },
                    zIndex: 1,
                    width: nodeSizePx,
                    height: nodeSizePx,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: isSelected ? "secondary.main" : "background.paper",
                    color: isSelected ? "secondary.contrastText" : "secondary.main",
                    border: 2,
                    borderColor: "secondary.main",
                    boxShadow: "0 0 0 6px #ffffff",
                    mb: { md: 2.5 },
                    transition: "transform 200ms var(--ease), background-color 200ms var(--ease), color 200ms var(--ease)",
                    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                  }}
                >
                  <Icon />
                </Box>

                <Typography
                  className="timeline-role"
                  variant="subtitle1"
                  component="h3"
                  sx={{ fontWeight: 600, lineHeight: 1.3, pt: { xs: 0.5, md: 0 }, color: isSelected ? "secondary.main" : "text.primary", transition: "color 200ms var(--ease)" }}
                >
                  {job.role}
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 600, color: "secondary.main", whiteSpace: "nowrap" }}>
                  {job.dates}
                </Typography>
                <Stack direction="row" alignItems="center" flexWrap="wrap" useFlexGap sx={{ mt: 0.5, columnGap: 1, rowGap: 0.5 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.4 }}>
                    {timelineOrg(job)}
                  </Typography>
                  {job.dates.includes("Present") && (
                    <Box
                      component="span"
                      sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#8f4c55", bgcolor: "secondary.light", borderRadius: 999, px: 1, py: 0.25 }}
                    >
                      Now
                    </Box>
                  )}
                </Stack>
              </Box>

              {isSelected && (
                <Box ref={mobileEditorRef} className="enter" sx={{ display: { xs: "block", md: "none" }, mt: 2.5, ml: -9 }}>
                  <EditorWindow jobs={jobs} selectedKey={selectedKey} onSelect={selectFromMobileEditor} />
                </Box>
              )}
            </Box>
          );
        })}
      </Box>

      <Box sx={{ display: { xs: "none", md: "block" }, mt: 5 }}>
        <EditorWindow jobs={jobs} selectedKey={selectedKey} onSelect={setSelectedKey} stackAll />
      </Box>
    </>
  );
}
