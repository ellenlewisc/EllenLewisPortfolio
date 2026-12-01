import { Box, Button, Container, IconButton, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { socialLinks } from "./components/socialLinks";
import FlightTrackingScreen from "./components/flightTrackingScreen";
import TrainingDashboardScreen from "./components/trainingDashboardScreen";
import BidrPhonesScreen from "./components/bidrPhonesScreen";
import TechList from "./components/techList";
import ExperienceTimeline from "./components/experienceTimeline";
import Reveal from "./components/reveal";

const experience = [
  {
    role: "Software Developer",
    company: "Immediac",
    file: "immediac.md",
    icon: "code",
    location: "Halifax, NS",
    dates: "Sep 2021 – Present",
    points: [
      "Full-stack developer responsible for designing, building, and maintaining client web applications and custom software solutions from initial requirements through deployment.",
      "Lead client meetings and demos, turning feedback into improvements alongside designers and other developers.",
    ],
    tech: [".NET", "C#", "SQL", "JavaScript", "Azure", "MCP"],
  },
  {
    role: "Software Developer",
    company: "Cougar Helicopters",
    note: "contract through Immediac",
    file: "cougar.md",
    icon: "flight",
    location: "St. John’s, NL",
    dates: "Mar 2024 – Dec 2025",
    points: [
      "Modernized internal systems by analyzing legacy codebases and rebuilding them as clean, maintainable web applications.",
      "Built a custom training platform and multiple APIs to improve employee certification tracking and company data management.",
    ],
    tech: [".NET", "C#", "SQL", "Next.js", "React"],
  },
  {
    role: "Teaching Assistant",
    company: "Dalhousie University",
    file: "dalhousie-ta.md",
    icon: "school",
    location: "Halifax, NS",
    dates: "May 2021 – Sep 2021",
    points: [
      "Led labs for CSCI 1105: Intro to Computer Science, and marked Java assignments and quizzes.",
    ],
    tech: ["Java"],
  },
  {
    role: "Computer Science Instructor",
    company: "SuperNOVA, Dalhousie co-op",
    file: "supernova.md",
    icon: "rocket",
    location: "Halifax, NS",
    dates: "Jan 2021 – May 2021",
    points: [
      "Instructed youth coding workshops of up to 200 students and designed a website for a high school space program.",
    ],
    tech: [],
  },
  {
    role: "Conference Website Admin",
    company: "Wild Blueberry Research, Dalhousie co-op",
    file: "wild-blueberry.md",
    icon: "leaf",
    location: "Truro, NS",
    dates: "Jun 2020 – Sep 2020",
    points: [
      "Built and maintained two Dalhousie program websites and supported research data entry.",
    ],
    tech: [],
  },
  {
    role: "Bachelor of Computer Science",
    company: "Dalhousie University",
    file: "dalhousie-degree.md",
    icon: "degree",
    location: "Halifax, NS",
    dates: "2018 – 2023",
    points: [],
    tech: [],
  },
];

const volunteering = [
  {
    role: "Volleyball Coach",
    company: "Nova Knights U16 girls",
    dates: "2026 – Present",
    description:
      "Plan and run practices, set goals for the season, and organize games with players, parents and the club.",
  },
  {
    role: "Wish Volunteer",
    company: "Make-A-Wish",
    dates: "2025 – Present",
    description:
      "Help plan and deliver wish reveals, working with families and Make-A-Wish staff to make each one special.",
  },
];

const work = [
  {
    title: "NSTU Conference Platform",
    context: "Immediac client project",
    year: "2026",
    description:
      "The Nova Scotia Teachers Union’s conference web app, serving over 20,000 members and built to handle up to 10,000 teachers registering at once. Member and admin portals cover conference setup, workshop ranking, capacity limits, template imports and Stripe payments.",
    role: "I led the complete redesign and rebuild of most of the platform.",
    tech: [".NET", "C#", "Stripe"],
    visual: { screenshot: "/images/work/nstu-conference-registration.webp" },
    caseStudy: "https://immediac.com/our-work/nstu",
  },
  {
    title: "NSTU Member Registry",
    context: "Immediac client project",
    year: "2026",
    description:
      "The Nova Scotia Teachers Union’s member registry, holding over 20,000 member records, with separate staff and member portals and role-based access by region and school. It includes case management, bulk email and SMS, PDF generation, and one login with 2FA across three platforms.",
    role: "I led the rebuild of their legacy system into a .NET 9 app on Azure, migrating all records while keeping the conference platform’s API working.",
    tech: [".NET", "C#", "SQL", "Azure", "Tailwind"],
    visual: { screenshot: "/images/work/nstu-registry-dashboard.webp" },
    caseStudy: "https://immediac.com/our-work/nstu",
  },
  {
    title: "Energy Atlantica Trading",
    context: "Immediac client project",
    year: "2026",
    description:
      "A data management and visualization platform replacing an energy arbitrage client’s legacy Access database, with dynamic reports, pricing calculations, invoicing, 2FA and audit logging. An MCP server lets AI tools extract pricing and transaction data from documents, with every AI-submitted record sent to a review queue for human approval.",
    role: "I led development and client communication, and migrated all of their existing data from the old database.",
    tech: [".NET", "C#", "MCP", "SQL"],
    visual: { screenshot: "/images/work/energy-atlantica-dashboard.webp" },
    caseStudy: "https://immediac.com/our-work/energy-atlantica",
  },
  {
    title: "VMO Operations Control API",
    context: "Cougar Helicopters",
    year: "2025",
    description:
      "A .NET Web API that connects Cougar Helicopters’ VMO flight management system (their scheduling and dispatch software) to their internal systems. It syncs flight data in real time to the legacy display and monitoring screens used around the base, so everyone sees the same flight information.",
    role: "I was the main developer, working directly with Cougar’s flight dispatch and IT teams.",
    tech: [".NET", "C#", "SQL", "REST APIs"],
    visual: { flightMap: true },
  },
  {
    title: "Pilot Training Platform",
    context: "Cougar Helicopters",
    year: "2024",
    description:
      "A custom training platform replacing Cougar Helicopters’ old systems for tracking, managing and auditing pilot certifications, with role-based access. Pilots’ positive feedback led Cougar to expand the app to also cover engineering records.",
    role: "I was one of two developers, working with Cougar’s pilots and administrative employees for requirements and feedback.",
    tech: [".NET", "C#", "Next.js", "React", "SQL", "OpenIddict"],
    visual: { trainingDashboard: true },
  },
  {
    title: "BIDR Platform",
    context: "Immediac client project",
    year: "2026",
    description:
      "A marketplace app for iOS, Android and the web that connects customers with local service providers. An AI assistant turns a customer’s job description into a structured request, every post passes AI moderation, and customers choose which contact details providers can see.",
    role: "I was one of three developers on the project, working primarily on the web app and the .NET backend.",
    tech: ["React Native", "Expo", ".NET", "C#", "Azure OpenAI"],
    visual: { bidrPhones: true },
  },
];

const process = [
  { step: "Requirements gathering" },
  { step: "Scoping & estimation" },
  { step: "Project plans" },
  { step: "Design & build", detail: "Full-stack, with planning & tracking, decision records and risk management" },
  { step: "Client communication & demos" },
  { step: "Test plans" },
  { step: "Deployment", detail: "Azure DevOps (CI/CD)" },
  { step: "Maintenance", detail: "Ongoing improvements after launch" },
];

const toolkit = [".NET", "C#", "Azure", "SQL", "JavaScript", "React", "Next.js", "Vue.js", "APIs", "Git", "AI & MCP integrations", "Python", "Java"];

const doodleStroke = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" };

function VolleyballDoodle() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <path {...doodleStroke} d="M33 7.5c13.6.4 24 11.6 23.5 25.3-.5 13.4-11.8 24-25.2 23.6C17.6 56 7 44.9 7.6 31.4 8.1 18 19.4 7.2 33 7.5Z" />
      <path {...doodleStroke} d="M15.5 14.5c11.4 6.3 18.6 18.9 17.4 41" />
      <path {...doodleStroke} d="M8.3 36.4c13.6-5.2 31-4.1 45.6-15.9" />
      <path {...doodleStroke} d="M31.6 7.9c6.8 9.3 17.4 18.4 24.7 36.6" />
      <path {...doodleStroke} d="M2.5 46.5l5-1.5M4.5 53l5.5-2.8" />
    </svg>
  );
}

function WishStarDoodle() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <path {...doodleStroke} d="M44 8.5l3 7.6 8.2.4-6.5 5.1 2.3 8-7-4.6-6.9 4.5 2.4-7.9-6.4-5.3 8.3-.2Z" />
      <path {...doodleStroke} d="M31 32.5c-7.4 7.3-14.8 12.6-26.5 17.2" />
      <path {...doodleStroke} d="M35.6 38.5c-5.5 7.7-12.2 13.4-22.4 19" />
      <path {...doodleStroke} d="M24 26.5c-5 2.6-10.4 4.2-17.5 4.6" />
    </svg>
  );
}

const volunteerDoodles = {
  "Volleyball Coach": VolleyballDoodle,
  "Wish Volunteer": WishStarDoodle,
};

const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function isCurrent(job) {
  return job.dates.includes("Present");
}

function startValue(dates) {
  const [, month, year] = dates.match(/(?:([A-Za-z]+)\s+)?(\d{4})/);
  return Number(year) * 12 + (month ? months.indexOf(month.slice(0, 3).toLowerCase()) : 0);
}

// ---------- shared look ----------

const ink = "#2a1d1b";
const display = "var(--font-display), sans-serif";

function SectionHeading({ title }) {
  return (
    <Typography variant="h2" sx={{ mb: { xs: 5, md: 8 }, fontSize: { xs: "2.6rem", md: "4rem" } }}>
      {title}
    </Typography>
  );
}

// ---------- hero ----------

// Name fills the left column; the photo plate on the right matches its height
function Hero() {
  return (
    <Box component="section" sx={{ bgcolor: "bloom.main" }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 5, md: 8 }, pb: { xs: 7, md: 9 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 7fr) minmax(0, 4fr)" }, columnGap: 7, rowGap: 5, alignItems: "stretch" }}>
          <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: { xs: 3.5, md: 4 }, minWidth: 0 }}>
            <Typography
              id="hero-name"
              variant="h1"
              className="fadeUp"
              sx={{ fontSize: { xs: "clamp(4.5rem, 33vw, 11rem)", md: "clamp(5.5rem, min(21vw, 62vh - 230px), 19rem)" }, lineHeight: 0.8, letterSpacing: "-0.045em", ml: "-0.04em" }}
            >
              Ellen
              <Box component="span" sx={{ display: "block", color: "secondary.main" }}>
                Lewis
              </Box>
            </Typography>

            <Box className="fadeUp" style={{ animationDelay: "80ms" }}>
              <Typography sx={{ fontSize: { xs: "1.15rem", md: "1.3rem" }, lineHeight: 1.55, maxWidth: "34ch" }}>
                Delivering custom client solutions at{" "}
                <Box
                  component="a"
                  href="https://immediac.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    fontWeight: 600,
                    textDecoration: "underline",
                    textDecorationThickness: "1px",
                    textUnderlineOffset: "0.2em",
                    transition: "color 200ms var(--ease)",
                    "&:hover": { color: "secondary.main" },
                  }}
                >
                  Immediac
                </Box>{" "}
                for over 5 years.
              </Typography>

              <Stack direction="row" alignItems="center" useFlexGap sx={{ mt: 3.5, gap: 1 }}>
                <Button component={Link} href="/contact" variant="contained" size="large">
                  Contact
                </Button>
                {socialLinks.map(({ href, label, Icon }) => (
                  <IconButton
                    key={label}
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    sx={{ ml: 0.5, color: "text.primary", transition: "color 200ms var(--ease)", "&:hover": { bgcolor: "transparent", color: "secondary.main" } }}
                  >
                    <Icon />
                  </IconButton>
                ))}
              </Stack>
            </Box>
          </Box>

          <Box
            className="fadeUp"
            style={{ animationDelay: "140ms" }}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2.25,
              p: { xs: 2, sm: 3 },
              borderRadius: { xs: "16px", md: "20px" },
              background: "radial-gradient(80% 70% at 100% 0%, rgba(255,255,255,0.35), transparent 60%), linear-gradient(160deg, #b8707a 0%, #8f4c55 100%)",
            }}
          >
            <Box sx={{ position: "relative", flex: { md: "1 1 auto" }, minHeight: { md: 300 }, aspectRatio: { xs: "1 / 1", sm: "16 / 10", md: "auto" }, borderRadius: "8px", overflow: "hidden", boxShadow: "0 24px 40px -24px rgba(42,29,27,0.6)" }}>
              <Box
                component="img"
                src="/images/ellen-lewis.jpg"
                alt="Ellen Lewis"
                fetchPriority="high"
                sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 22%" }}
              />
            </Box>
            <Box sx={{ px: { xs: 0.5, sm: 0 }, pb: { xs: 0.5, sm: 0 } }}>
              <Typography sx={{ fontWeight: 600, color: "#ffffff" }}>Full-stack software developer</Typography>
              <Typography sx={{ color: "#fbe3e3" }}>Halifax, NS · Remote</Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

// ---------- projects ----------

function ProjectScreen({ project, eager }) {
  const { visual } = project;

  if (visual.flightMap) return <FlightTrackingScreen />;
  if (visual.trainingDashboard) return <TrainingDashboardScreen />;
  if (visual.bidrPhones) return <BidrPhonesScreen />;

  return (
    <Box
      component="img"
      src={visual.screenshot}
      alt={`${project.title} screenshot`}
      loading={eager ? "eager" : "lazy"}
      sx={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top" }}
    />
  );
}

// Screens sit flat on a coloured plate with no 3D transforms, so screenshots stay sharp
const plates = [
  "radial-gradient(80% 70% at 100% 0%, rgba(255,255,255,0.35), transparent 60%), linear-gradient(160deg, #b8707a 0%, #8f4c55 100%)",
  "radial-gradient(80% 70% at 100% 0%, rgba(181,114,122,0.28), transparent 65%), linear-gradient(160deg, #4a332d 0%, #2a1d1b 100%)",
];

function BrowserBar() {
  const dot = { width: { xs: 6, md: 8 }, height: { xs: 6, md: 8 }, borderRadius: "50%", bgcolor: "#dccfcb" };

  return (
    <Box
      aria-hidden="true"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: { xs: 1.25, md: 1.75 },
        height: { xs: 22, md: 30 },
        bgcolor: "#f6f1ef",
        borderBottom: "1px solid #ece3e0",
      }}
    >
      <Box sx={{ display: "flex", gap: { xs: "4px", md: "6px" }, width: { xs: 26, md: 36 }, flexShrink: 0 }}>
        <Box sx={dot} />
        <Box sx={dot} />
        <Box sx={dot} />
      </Box>
      <Box
        sx={{
          flex: "0 1 55%",
          mx: "auto",
          minWidth: 0,
          height: { xs: 12, md: 17 },
          borderRadius: 999,
          bgcolor: "#ffffff",
          border: "1px solid #ece3e0",
        }}
      />
      <Box sx={{ width: { xs: 26, md: 36 }, flexShrink: 0 }} />
    </Box>
  );
}

function ProjectVisual({ project, index }) {
  if (!project.visual) return null;

  const stage = (
    <Box
      sx={{
        position: "relative",
        aspectRatio: "16 / 11",
        overflow: "hidden",
        borderRadius: { xs: "16px", md: "20px" },
        background: plates[index % 2],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        "& .screen": {
          position: "relative",
          width: project.visual.bidrPhones ? "100%" : "86%",
          overflow: "hidden",
          borderRadius: { xs: "5px", md: "8px" },
          ...(project.visual.bidrPhones
            ? { overflow: "visible" }
            : { bgcolor: "#ffffff", boxShadow: "0 0 0 1px rgba(29,23,21,0.08), 0 24px 48px -28px rgba(29,23,21,0.35)" }),
          transition: "transform 300ms var(--ease)",
        },
        // Only clickable projects respond to hover; the rest stay still
        ...(project.caseStudy && {
          cursor: "pointer",
          "@media (hover: hover) and (pointer: fine)": { "&:hover .screen": { transform: "translateY(-6px)" } },
        }),
        "@media (prefers-reduced-motion: reduce)": { "& .screen": { transition: "none" } },
      }}
    >
      <Box className="screen">
        {!project.visual.bidrPhones && <BrowserBar />}
        <Box sx={{ position: "relative", aspectRatio: project.visual.bidrPhones ? "16 / 11" : "16 / 10", bgcolor: project.visual.flightMap ? "#0b1726" : project.visual.bidrPhones ? "transparent" : "#ffffff" }}>
          <ProjectScreen project={project} eager={index < 2} />
        </Box>
      </Box>
    </Box>
  );

  if (!project.caseStudy) return stage;

  return (
    <Box
      component="a"
      href={project.caseStudy}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      sx={{ display: "block", borderRadius: { xs: "16px", md: "20px" } }}
    >
      {stage}
    </Box>
  );
}

function ProjectRow({ project, index }) {
  const flip = index % 2 === 1;

  return (
    <Box
      component="article"
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: flip ? "5fr 7fr" : "7fr 5fr" },
        columnGap: { md: 7 },
        rowGap: 3,
        alignItems: { xs: "center", md: "start" },
      }}
    >
      <Reveal sx={{ order: { md: flip ? 2 : 1 }, position: { md: "sticky" }, top: { md: 112 } }}>
        <ProjectVisual project={project} index={index} />
      </Reveal>

      <Box sx={{ order: { md: flip ? 1 : 2 } }}>
        <Typography component="h3" sx={{ fontFamily: display, fontWeight: 700, fontSize: { xs: "1.9rem", md: "2.3rem" }, lineHeight: 1.05, letterSpacing: "-0.03em", textWrap: "balance" }}>
          {project.title}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, color: "secondary.main", fontWeight: 600 }}>
          {project.context}, {project.year}
        </Typography>
        {project.role && (
          <Typography sx={{ mt: 2.5, pl: 2, borderLeft: 2, borderColor: "secondary.main", fontWeight: 500, lineHeight: 1.55 }}>
            {project.role}
          </Typography>
        )}
        <Typography color="text.secondary" sx={{ lineHeight: 1.7, mt: 2.5, fontSize: "0.975rem" }}>
          {project.description}
        </Typography>
        <TechList items={project.tech} />
        {project.caseStudy && (
          <Box
            component="a"
            href={project.caseStudy}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`More about this project on immediac.com: ${project.title}`}
            sx={{
              display: "inline-block",
              mt: 2.5,
              color: "text.primary",
              fontWeight: 600,
              backgroundImage: "linear-gradient(currentColor, currentColor)",
              backgroundSize: "100% 1px",
              backgroundPosition: "0 100%",
              backgroundRepeat: "no-repeat",
              pb: "2px",
              transition: "color 250ms var(--ease), background-size 250ms var(--ease)",
              "&:hover": { color: "secondary.main", backgroundSize: "0% 1px", backgroundPosition: "100% 100%" },
            }}
          >
            More about this project on immediac.com <Box component="span" aria-hidden="true">↗</Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}

// ---------- volunteering & skills ----------

function Volunteering() {
  return (
    <Box component="section" id="volunteering" sx={{ bgcolor: "bloom.main", borderTop: 1, borderColor: "divider" }}>
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <SectionHeading title="Volunteering" />

        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            columnGap: 8,
            borderRadius: { xs: "16px", md: "20px" },
            px: { xs: 3, md: 6 },
            py: { xs: 1, md: 2 },
            color: "#f6ecea",
            background: "radial-gradient(80% 70% at 100% 0%, rgba(181,114,122,0.28), transparent 65%), linear-gradient(160deg, #4a332d 0%, #2a1d1b 100%)",
          }}
        >
          {volunteering.map((item, index) => {
            const Doodle = volunteerDoodles[item.role];

            return (
              <Box
                key={item.role}
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "52px 1fr", md: "68px 1fr" },
                  columnGap: { xs: 2.5, md: 3.5 },
                  py: { xs: 3.5, md: 4.5 },
                  borderTop: { xs: index === 0 ? 0 : "1px solid rgba(246,236,234,0.14)", md: 0 },
                }}
              >
                <Box sx={{ color: "#dba1a9", width: { xs: 52, md: 68 }, height: { xs: 52, md: 68 }, transform: index % 2 ? "rotate(6deg)" : "rotate(-8deg)" }}>
                  {Doodle && <Doodle />}
                </Box>
                <Box>
                  <Typography
                    component="h3"
                    sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "1.75rem" }, lineHeight: 1.15, letterSpacing: "-0.02em" }}
                  >
                    {item.role}
                  </Typography>
                  <Typography sx={{ mt: 0.5, color: "#dba1a9", fontWeight: 600 }}>
                    {item.company}, {item.dates}
                  </Typography>
                  <Typography sx={{ color: "#e6d8d4", lineHeight: 1.7, mt: 1.5 }}>{item.description}</Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}

function HowIWork() {
  return (
    <>
      <Box
        component="ol"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" },
          columnGap: 5,
          rowGap: { xs: 4, md: 6 },
        }}
      >
        {process.map((item, index) => (
          <Box component="li" key={item.step} sx={{ display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", columnGap: 2.5, alignItems: "baseline" }}>
            <Box
              component="span"
              aria-hidden="true"
              sx={{ fontFamily: display, fontWeight: 800, fontSize: { xs: "2.6rem", md: "3.2rem" }, lineHeight: 1, letterSpacing: "-0.04em", color: "secondary.main", minWidth: "1.1ch" }}
            >
              {index + 1}
            </Box>
            <Box>
              <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.2rem", md: "1.3rem" }, lineHeight: 1.25, letterSpacing: "-0.01em" }}>
                {item.step}
              </Typography>
              {item.detail && (
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                  {item.detail}
                </Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: { xs: 8, md: 10 }, pt: { xs: 4, md: 5 }, borderTop: 1, borderColor: "divider" }}>
        <Typography component="h3" sx={{ fontFamily: display, fontWeight: 700, fontSize: { xs: "1.6rem", md: "2rem" }, letterSpacing: "-0.03em", mb: 2.5 }}>
          What I work with
        </Typography>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexWrap: "wrap", gap: 1.25 }}>
          {toolkit.map((tool) => (
            <Box component="li" key={tool} sx={{ px: 1.75, py: 0.75, borderRadius: 999, bgcolor: "bloom.main", fontWeight: 500, fontSize: "0.95rem" }}>
              {tool}
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
}

// ---------- page ----------

export default function Home() {
  return (
    <>
      <Hero />

      <Box component="section" id="work" sx={{ borderTop: 1, borderColor: "divider" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 10, md: 16 } }}>
          <SectionHeading title="Recent projects" />

          <Stack spacing={{ xs: 10, md: 16 }}>
            {work.map((project, index) => (
              <ProjectRow key={project.title} project={project} index={index} />
            ))}
          </Stack>

          <Typography variant="body2" color="text.secondary" sx={{ mt: { xs: 8, md: 12 }, maxWidth: 640 }}>
            These images are test data or illustrative mockups due to client confidentiality.
          </Typography>
        </Container>
      </Box>

      <Box component="section" id="experience" sx={{ borderTop: 1, borderColor: "divider" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 10, md: 16 } }}>
          <SectionHeading title="Experience" />
          <ExperienceTimeline
            jobs={[...experience].sort((a, b) => isCurrent(a) - isCurrent(b) || startValue(a.dates) - startValue(b.dates))}
          />
        </Container>
      </Box>

      <Volunteering />

      <Box component="section" id="skills" sx={{ borderTop: 1, borderColor: "divider" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 10, md: 16 } }}>
          <SectionHeading title="How I work" />
          <HowIWork />
        </Container>
      </Box>

      <Box
        component="section"
        sx={{
          color: "primary.contrastText",
          background: "radial-gradient(60% 90% at 100% 0%, rgba(181,114,122,0.28), transparent 65%), linear-gradient(160deg, #4a332d 0%, #2a1d1b 100%)",
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 9, md: 12 } }}>
          <Typography variant="h2" sx={{ fontSize: { xs: "2.8rem", md: "4rem" }, mb: 2 }}>
            Let’s connect
          </Typography>
          <Typography sx={{ color: "#e3cfcc", maxWidth: "34ch", fontSize: { xs: "1.15rem", md: "1.3rem" }, lineHeight: 1.55 }}>
            Have a question about something here? Send me a message and I’ll get back to you.
          </Typography>
          <Button
            component={Link}
            href="/contact"
            variant="contained"
            size="large"
            sx={{ mt: 3.5, bgcolor: "#ffffff", color: "primary.main", "&:hover": { bgcolor: "secondary.light" } }}
          >
            Contact
          </Button>
        </Container>
      </Box>
    </>
  );
}
