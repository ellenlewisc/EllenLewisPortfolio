import { Box, Button, Container, Grid, IconButton, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { socialLinks } from "./components/socialLinks";
import FlightTrackingScreen from "./components/flightTrackingScreen";
import EnergyDashboardScreen from "./components/energyDashboardScreen";
import TrainingDashboardScreen from "./components/trainingDashboardScreen";
import BidrPhonesScreen from "./components/bidrPhonesScreen";
import TechList from "./components/techList";
import ExperienceTimeline from "./components/experienceTimeline";

const experience = [
  {
    role: "Software Developer",
    company: "ImmediaC",
    icon: "code",
    location: "Halifax, NS",
    dates: "Sep 2021 – Present",
    points: [
      "Design, build and maintain websites and custom web applications for clients using .NET, SQL Server, Azure and a range of front-end frameworks.",
      "Meet with clients to define scope, set timelines, demo new features and gather feedback.",
      "Integrate third-party services, including payment processors, CRMs and AI tools.",
      "Write project plans before development and test documentation before launch, so the team and client can give feedback early.",
    ],
    tech: [".NET", "C#", "SQL", "Azure", "JavaScript"],
  },
  {
    role: "Software Developer (Contract through ImmediaC)",
    company: "Cougar Helicopters",
    icon: "flight",
    location: "St. John's, NL",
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
    icon: "rocket",
    location: "Halifax, NS",
    dates: "Jan 2021 – May 2021",
    points: [
      "Led youth workshops and helped design content introducing computer science through coding, animation and hands-on activities.",
      "Designed and initiated the development of a website for the launch of a new high school space program.",
    ],
    tech: [],
  },
  {
    role: "Conference Website Manager & Research Assistant",
    company: "Wild Blueberry Research, Dalhousie co-op",
    icon: "leaf",
    location: "Truro, NS",
    dates: "Jun 2020 – Sep 2020",
    points: [
      "Built and maintained two websites for the research program, keeping their platform up to date with conference information.",
      "Supported day-to-day research operations: analyzing plant samples and keeping data records accurate.",
    ],
    tech: [],
  },
  {
    role: "Bachelor of Computer Science",
    company: "Dalhousie University",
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
    context: "ImmediaC client project",
    year: "2026",
    description:
      "The Nova Scotia Teachers Union's conference registration and management platform. In the member portal, teachers register for a conference, rank their workshop choices and pay through Stripe. It's built to handle bursts of up to 10,000 teachers on registration day, when everyone signs in at once to get the conference they want. In the admin portal, staff set up each conference with fees, workshops, custom questions and capacity limits, or use an AI feature to build it from a template submitted by volunteers. Each conference syncs to the NSTU public website. I led the rebuild of their legacy system into the platform they use today.",
    tech: [".NET", "C#", "Stripe", "OpenAI"],
    visual: { screenshot: "/images/work/nstu-conference.webp" },
    caseStudy: "https://immediac.com/our-work/nstu",
  },
  {
    title: "NSTU Member Registry",
    context: "ImmediaC client project",
    year: "2026",
    description:
      "The Nova Scotia Teachers Union's member registry, which holds over 20,000 member records. Staff and members each have their own portal, and access is controlled by role as well as by region and school, with different permissions allowed at each level. It also includes member and case management, bulk email and SMS, and PDF document generation. Users have one login across three platforms using their account on the union's public website, with required 2FA. I led the rebuild of their legacy system into a .NET 9 app on Azure, migrating the records from the old database and keeping the API structure the same so the conference platform kept working with it after the switch.",
    tech: [".NET", "C#", "SQL", "Azure", "Tailwind"],
    visual: { screenshot: "/images/work/nstu-registry.webp" },
    caseStudy: "https://immediac.com/our-work/nstu",
  },
  {
    title: "Energy Trading Platform",
    context: "ImmediaC client project",
    year: "2026",
    description:
      "A data management and visualization platform for an energy arbitrage client, replacing their legacy Access database. Staff track daily pricing and transaction data in one place, with a dashboard of dynamic reports, pricing calculations and invoice generation. The app requires 2FA and keeps an audit log of all activity. An MCP server lets staff query and upload data from within the AI tools they already use, and at the client's request, anything uploaded through AI is held for review before it's saved. I led development and client communication, and migrated all of their existing data from the old database.",
    tech: [".NET", "C#", "MCP Servers", "AI"],
    visual: { energyDashboard: true },
    caseStudy: "https://immediac.com/our-work/energy-atlantica",
  },
  {
    title: "VMO Operations Control API",
    context: "Cougar Helicopters",
    year: "2025",
    description:
      "A .NET Web API that connects Cougar Helicopters' VMO flight management system (their scheduling and dispatch software) to their internal systems. It syncs flight data in real time to the legacy display and monitoring screens used around the base, so everyone sees the same flight information. I was the main developer, working directly with Cougar's flight dispatch and IT teams.",
    tech: [".NET", "C#", "SQL", "REST APIs"],
    visual: { flightMap: true },
  },
  {
    title: "Pilot Training Platform",
    context: "Cougar Helicopters",
    year: "2024 – 2025",
    description:
      "A custom training platform that replaced Cougar Helicopters' old systems for tracking, managing and auditing pilot certifications. Pilots' positive feedback on the platform led Cougar to expand it to cover engineering training records as well.",
    tech: [".NET", "C#", "Next.js", "React", "SQL", "OpenIddict"],
    visual: { trainingDashboard: true },
  },
  {
    title: "BIDR Platform",
    context: "ImmediaC client project",
    year: "2026",
    description:
      "A marketplace app for iOS, Android and the web that connects customers with local service providers. Customers describe a job to an AI assistant, which turns the conversation into a structured service request, and providers browse matching requests nearby. Every post goes through AI moderation before it goes live, and customers choose which contact details each provider can see. Built with React Native and Expo on a .NET backend, using Azure OpenAI for the AI features. I was one of three developers on the project.",
    tech: ["React Native", "Expo", ".NET", "C#", "Azure OpenAI"],
    visual: { bidrPhones: true },
  },
];

const skills = [
  { group: "Technical", items: [".NET", "Azure", "React", "Next.js", "Vue.js", "APIs", "Git", "AI & MCP integrations"] },
  { group: "Languages", items: ["C#", "JavaScript", "SQL", "Python", "Java"] },
  { group: "People & delivery", items: ["Client communication & demos", "Coaching & teaching", "Requirements gathering", "Scoping & estimation", "Planning & tracking", "Risk management"] },
  { group: "Documentation", items: ["Project plans", "Decision records", "Test plans"] },
];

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

// Name split around the photo: "Ellen" top-left, "Lewis" bottom-right
function Hero() {
  // Sized so each word fits inside its own column, clear of the photo
  const big = { xs: "5.4rem", sm: "8rem", md: "calc((100vw - 408px) / 4.8)", lg: "10.2rem" };
  return (
    <Box component="section" sx={{ bgcolor: "bloom.main" }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 }, pb: { xs: 8, md: 10 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 280px 1fr" }, gridTemplateRows: { md: "auto 1fr auto" }, columnGap: { md: 5 }, rowGap: 3, alignItems: "start" }}>
          <Typography variant="h1" sx={{ order: { xs: 1, md: 0 }, gridColumn: { md: 1 }, gridRow: { md: 1 }, justifySelf: { md: "end" }, ml: { xs: "-0.05em", md: 0 }, mr: { md: 2 }, fontSize: big, lineHeight: 0.86, zIndex: 1 }}>Ellen</Typography>
          <Stack sx={{ order: { xs: 3, md: 0 }, gridColumn: { md: 3 }, gridRow: { md: 1 }, textAlign: { md: "right" }, pt: { md: 2 } }}>
            <Typography sx={{ fontWeight: 600 }}>Full-stack software developer</Typography>
            <Typography sx={{ color: "text.secondary" }}>Halifax, NS · Remote</Typography>
          </Stack>
          <Box component="img" src="/images/ellen-lewis.jpg" alt="Ellen Lewis" sx={{ order: { xs: 4, md: 0 }, gridColumn: { md: 2 }, gridRow: { md: "1 / 4" }, mt: { md: 9 }, display: "block", width: { xs: "100%", md: 280 }, aspectRatio: { xs: "3 / 2", sm: "2 / 1", md: "4 / 5" }, objectFit: "cover", objectPosition: "center 22%", borderRadius: "6px" }} />
          <Typography variant="h1" sx={{ order: { xs: 2, md: 0 }, gridColumn: { md: 3 }, gridRow: { md: 2 }, alignSelf: "end", justifySelf: { md: "end" }, ml: { xs: "-0.05em", md: 0 }, mr: { md: "-0.01em" }, color: "secondary.main", fontSize: big, lineHeight: 0.86, zIndex: 1, mt: { xs: -3, md: 0 } }}>Lewis</Typography>
          <Box sx={{ order: { xs: 5, md: 0 }, gridColumn: { md: 1 }, gridRow: { md: 3 }, alignSelf: "end" }}>
              <Typography sx={{ fontSize: { xs: "1.15rem", md: "1.3rem" }, lineHeight: 1.55, maxWidth: 440 }}>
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
                  ImmediaC
                </Box>{" "}
                for over 5 years.
              </Typography>

              <Stack direction="row" alignItems="center" useFlexGap sx={{ mt: 3.5, gap: 1 }}>
                <Button component={Link} href="/contact" variant="contained" size="large">
                  Get in touch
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
      </Container>
    </Box>
  );
}

// ---------- projects ----------

function ProjectScreen({ project }) {
  const { visual } = project;

  if (visual.flightMap) return <FlightTrackingScreen />;
  if (visual.energyDashboard) return <EnergyDashboardScreen />;
  if (visual.trainingDashboard) return <TrainingDashboardScreen />;
  if (visual.bidrPhones) return <BidrPhonesScreen />;

  return (
    <Box
      component="img"
      src={visual.screenshot}
      alt={`${project.title} screenshot`}
      loading="lazy"
      sx={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top" }}
    />
  );
}

// The real screen sits flat and centred on a coloured plate, with even space on every side.
// No 3D transforms, so screenshots stay sharp.
const plates = [
  "#f3e2e2",
  "radial-gradient(80% 70% at 100% 0%, rgba(181,114,122,0.28), transparent 65%), linear-gradient(160deg, #4a332d 0%, #2a1d1b 100%)",
];

function ProjectVisual({ project, index }) {
  if (!project.visual) return null;

  const stage = (
    <Box
      sx={{
        position: "relative",
        aspectRatio: "16 / 11",
        overflow: "hidden",
        borderRadius: "4px",
        background: plates[index % 2],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        "& .screen": {
          position: "relative",
          width: "86%",
          aspectRatio: "16 / 10",
          overflow: "hidden",
          borderRadius: "4px",
          bgcolor: project.visual.flightMap ? "#0b1726" : "#ffffff",
          boxShadow: "0 0 0 1px rgba(29,23,21,0.08), 0 24px 48px -28px rgba(29,23,21,0.35)",
          transition: "transform 500ms var(--ease)",
        },
        // Only clickable projects respond to hover; the rest stay still
        ...(project.caseStudy && {
          cursor: "pointer",
          "&:hover .screen": { transform: "translateY(-6px)" },
        }),
        "@media (prefers-reduced-motion: reduce)": { "& .screen": { transition: "none" } },
      }}
    >
      <Box className="screen">
        <ProjectScreen project={project} />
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
      aria-label={`View ${project.title} on immediac.com`}
      sx={{ display: "block", borderRadius: "8px", "&:focus-visible": { outline: "3px solid #a35d66", outlineOffset: 4 } }}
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
        alignItems: "center",
      }}
    >
      <Box sx={{ order: { md: flip ? 2 : 1 } }}>
        <ProjectVisual project={project} index={index} />
      </Box>

      <Box sx={{ order: { md: flip ? 1 : 2 } }}>
        <Stack direction="row" justifyContent="space-between" spacing={2} sx={{ mb: 1.5, pb: 1.5, borderBottom: 1, borderColor: "divider" }}>
          <Typography variant="body2" color="secondary" sx={{ fontWeight: 600 }}>
            {project.context}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>
            {project.year}
          </Typography>
        </Stack>
        <Typography component="h3" sx={{ fontFamily: display, fontWeight: 700, fontSize: { xs: "1.9rem", md: "2.3rem" }, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
          {project.title}
        </Typography>
        <Typography color="text.secondary" sx={{ lineHeight: 1.7, mt: 2, fontSize: "0.975rem" }}>
          {project.description}
        </Typography>
        <TechList items={project.tech} />
        {project.caseStudy && (
          <Box
            component="a"
            href={project.caseStudy}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on immediac.com`}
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
              transition: "color 250ms var(--ease), background-size 350ms var(--ease)",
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
            borderRadius: { xs: "20px", md: "28px" },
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
                  <Typography variant="body2" sx={{ color: "#dba1a9", fontWeight: 600 }}>
                    {item.dates}
                  </Typography>
                  <Typography
                    component="h3"
                    sx={{ mt: 0.5, fontWeight: 700, fontSize: { xs: "1.5rem", md: "1.75rem" }, lineHeight: 1.15, letterSpacing: "-0.02em" }}
                  >
                    {item.role}
                  </Typography>
                  <Typography sx={{ color: "#cdb9b4" }}>{item.company}</Typography>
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

function SkillGroups() {
  return (
    <Grid container spacing={{ xs: 5, md: 6 }}>
      {skills.map((skill) => (
        <Grid key={skill.group} size={{ xs: 12, sm: 6, md: 3 }}>
          <Box>
            <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.15rem", pb: 1.5, mb: 1.5, borderBottom: 2, borderColor: "secondary.main" }}>
              {skill.group}
            </Typography>
            <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
              {skill.items.map((item) => (
                <Typography component="li" key={item} color="text.secondary" sx={{ py: 0.5 }}>
                  {item}
                </Typography>
              ))}
            </Box>
          </Box>
        </Grid>
      ))}
    </Grid>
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
            NSTU screenshots are from ImmediaC&apos;s published case study, using test data. Other project images are illustrative mockups.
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
          <SkillGroups />
        </Container>
      </Box>

      <Box component="section" sx={{ bgcolor: "primary.main", color: "primary.contrastText" }}>
        <Container
          maxWidth="lg"
          sx={{
            py: { xs: 9, md: 12 },
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "flex-end" },
            justifyContent: "space-between",
            gap: 4,
          }}
        >
          <Box>
            <Typography variant="h2" sx={{ fontSize: { xs: "2.8rem", md: "4rem" }, mb: 1.5 }}>
              Let&apos;s connect
            </Typography>
            <Typography sx={{ color: "#e3cfcc", maxWidth: 520 }}>
              Have a question about something here? Send me a message and I&apos;ll get back to you.
            </Typography>
          </Box>
          <Button
            component={Link}
            href="/contact"
            variant="contained"
            size="large"
            sx={{ bgcolor: "#ffffff", color: "primary.main", "&:hover": { bgcolor: "secondary.light" } }}
          >
            Contact
          </Button>
        </Container>
      </Box>
    </>
  );
}
