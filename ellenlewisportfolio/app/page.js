import Link from "next/link";
import Hero from "./components/hero";
import GlassStage, { LeadedPanes } from "./components/glassStage";
import { LeafShadow, TrailingVine } from "./components/wallDecor";
import GardenVine from "./components/gardenVine";
import NightGarden from "./components/nightGarden";
import FlightTrackingScreen from "./components/flightTrackingScreen";
import TrainingDashboardScreen from "./components/trainingDashboardScreen";
import BidrPhonesScreen from "./components/bidrPhonesScreen";
import TechList from "./components/techList";
import ExperienceTimeline from "./components/experienceTimeline";

const experience = [
  {
    role: "Software Developer",
    company: "Immediac",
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
    icon: "school",
    location: "Halifax, NS",
    dates: "May 2021 – Sep 2021",
    points: ["Led labs for CSCI 1105: Intro to Computer Science, and marked Java assignments and quizzes."],
    tech: ["Java"],
  },
  {
    role: "Computer Science Instructor",
    company: "SuperNOVA, Dalhousie co-op",
    icon: "teach",
    location: "Halifax, NS",
    dates: "Jan 2021 – May 2021",
    points: ["Instructed youth coding workshops of up to 200 students and designed a website for a high school space program."],
    tech: [],
  },
  {
    role: "Conference Website Admin",
    company: "Wild Blueberry Research, Dalhousie co-op",
    icon: "leaf",
    location: "Truro, NS",
    dates: "Jun 2020 – Sep 2020",
    points: ["Built and maintained two Dalhousie program websites and supported research data entry."],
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
    description: "Plan and run practices, set goals for the season, and organize games with players, parents and the club.",
  },
  {
    role: "Wish Volunteer",
    company: "Make-A-Wish",
    dates: "2025 – Present",
    description: "Help plan and deliver wish reveals, working with families and Make-A-Wish staff to make each one special.",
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
  { title: "Requirements & planning", detail: "Requirements gathering, scoping & estimation, and project plans" },
  { title: "Design, build & test", detail: "Full-stack, with planning & tracking, decision records, risk management and test plans" },
  { title: "Client demos & feedback" },
  { title: "Deployment & maintenance", detail: "Azure DevOps (CI/CD), with ongoing improvements after launch" },
];

const toolkit = [".NET", "C#", "Azure", "SQL", "JavaScript", "React", "Next.js", "Vue.js", "APIs", "Git", "AI & MCP integrations", "Java"];
const tileColors = ["#f6c9d3", "#cfe2c4", "#fbe4e8", "#bcd6ae", "#f2b6c4", "#e6f0de"];
const glassTints = ["rose", "sage", "amber"];

const doodleStroke = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" };

function VolleyballDoodle() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <path {...doodleStroke} d="M33 7.5c13.6.4 24 11.6 23.5 25.3-.5 13.4-11.8 24-25.2 23.6C17.6 56 7 44.9 7.6 31.4 8.1 18 19.4 7.2 33 7.5Z" />
      {[0, 120, 240].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 32 32)`}>
          <path {...doodleStroke} d="M32 32C31 23.5 26 16.5 17.5 12.5" />
          <path {...doodleStroke} d="M38.5 30C38 20.5 33 12.5 25 8.6" />
        </g>
      ))}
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

function SectionTitle({ children }) {
  return <h2 className="display mb-12 text-[clamp(2.6rem,5.5vw,4.4rem)] leading-none font-[470] tracking-[-0.02em] md:mb-[88px]">{children}</h2>;
}

function BrowserBar() {
  return (
    <div aria-hidden="true" className="flex h-[22px] items-center gap-1.5 border-b border-[#eee2de] bg-[#f8f1ee] px-2.5 md:h-7 md:px-3.5">
      <span className="h-1.5 w-1.5 rounded-full bg-[#e2d2cd] md:h-2 md:w-2" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#e2d2cd] md:h-2 md:w-2" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#e2d2cd] md:h-2 md:w-2" />
      <span className="mx-auto h-3 flex-[0_1_50%] rounded-full border border-[#eee2de] bg-white md:h-[15px]" />
    </div>
  );
}

function ProjectScreen({ project, eager }) {
  const { visual } = project;
  if (visual.flightMap) return <FlightTrackingScreen />;
  if (visual.trainingDashboard) return <TrainingDashboardScreen />;
  if (visual.bidrPhones) return <BidrPhonesScreen />;
  return (
    <img
      src={visual.screenshot}
      alt={`${project.title} screenshot`}
      loading={eager ? "eager" : "lazy"}
      className="block h-full w-full object-cover object-left-top"
    />
  );
}

function ProjectRow({ project, index }) {
  const flip = index % 2 === 1;
  const phones = Boolean(project.visual.bidrPhones);

  return (
    <article className={`grid items-center gap-7 md:gap-14 ${flip ? "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"}`}>
      <div className={flip ? "md:order-2" : ""}>
        <GlassStage tint={glassTints[index % glassTints.length]} seed={index + 1} href={project.caseStudy} label={project.title}>
          {phones ? (
            <div className="relative aspect-[16/11]">
              <ProjectScreen project={project} eager={index < 2} />
            </div>
          ) : (
            <div className="mx-auto w-[84%] overflow-hidden rounded-md bg-white shadow-[0_0_0_1px_rgba(59,34,41,.1),0_30px_60px_-30px_rgba(59,34,41,.55)] md:rounded-[10px]">
              <BrowserBar />
              <div className={`relative aspect-[16/10] ${project.visual.flightMap ? "bg-[#0b1726]" : "bg-white"}`}>
                <ProjectScreen project={project} eager={index < 2} />
              </div>
            </div>
          )}
        </GlassStage>
      </div>

      <div className={flip ? "md:order-1" : ""}>
        <h3 className="display text-[clamp(2rem,3.2vw,2.6rem)] leading-[1.05] font-[480] tracking-[-0.015em] text-balance">{project.title}</h3>
        <p className="mt-2.5 font-medium text-lead-soft">
          {project.context}, {project.year}
        </p>
        {project.role && <p className="mt-5 border-l-2 border-rose pl-4 leading-[1.55] font-medium">{project.role}</p>}
        <p className="mt-4 max-w-[60ch] leading-[1.7] text-lead-soft">{project.description}</p>
        <TechList items={project.tech} />
        {project.caseStudy && (
          <a
            href={project.caseStudy}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`More about this project on immediac.com: ${project.title}`}
            className="text-link mt-5 inline-block"
          >
            More about this project on immediac.com <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

function Volunteering() {
  return (
    <section id="volunteering" className="bg-wall-light py-[clamp(88px,12vw,150px)]">
      <div className="wrap">
        <SectionTitle>Volunteering</SectionTitle>
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          {volunteering.map((item, index) => {
            const Doodle = volunteerDoodles[item.role];
            return (
              <article
                key={item.role}
                className="overflow-hidden border-[3px] border-lead bg-[#fdf6f3] shadow-[0_30px_60px_-40px_rgba(59,34,41,.5)] [border-radius:50%_50%_22px_22px/160px_160px_22px_22px] md:[border-radius:50%_50%_22px_22px/220px_220px_22px_22px]"
              >
                <div className="relative grid h-[190px] place-items-center md:h-[250px]">
                  <LeadedPanes tint={index % 2 ? "sage" : "rose"} seed={index + 11} />
                  <div className="relative mt-10 grid h-[92px] w-[92px] place-items-center rounded-full border-[3px] border-lead bg-paper p-4 text-rose-deep shadow-[inset_0_0_0_6px_rgba(246,217,221,.7)]">
                    <div className={`h-full w-full ${index % 2 ? "rotate-6" : "-rotate-[8deg]"}`}>{Doodle && <Doodle />}</div>
                  </div>
                </div>
                <div className="border-t-[3px] border-lead px-6 pt-7 pb-8 md:px-9 md:pt-8 md:pb-10">
                  <h3 className="display text-[1.6rem] leading-[1.15] font-[480] tracking-[-0.015em] md:text-[1.85rem]">{item.role}</h3>
                  <p className="mt-1 font-medium text-lead-soft">
                    {item.company}, {item.dates}
                  </p>
                  <p className="mt-3 leading-[1.7] text-lead-soft">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HowIWork() {
  return (
    <section id="skills" className="py-[clamp(88px,12vw,150px)]">
      <div className="wrap">
        <SectionTitle>How I work</SectionTitle>
        <GardenVine steps={process} />
        <h3 className="display mt-6 mb-6 text-[2rem] font-[480]">What I work with</h3>
        <ul className="flex flex-wrap gap-1.5">
          {toolkit.map((tool, i) => (
            <li
              key={tool}
              className="relative rounded-md px-[18px] py-3.5 font-semibold shadow-[inset_2px_2px_0_rgba(255,255,255,.55),inset_-2px_-2px_0_rgba(59,34,41,.08)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[linear-gradient(135deg,rgba(255,255,255,.45),transparent_45%)] after:content-['']"
              style={{ background: tileColors[i % tileColors.length] }}
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LetsConnect() {
  return (
    <section className="relative overflow-hidden pt-[360px] pb-[120px] text-moon" style={{ background: "radial-gradient(80% 120% at 70% 0%, #1f3a2b 0%, #13221a 60%)" }}>
      <NightGarden id="connect" />
      <div className="wrap relative">
        <h2 className="display text-[clamp(2.8rem,6vw,4.6rem)] leading-none font-[460] tracking-[-0.02em]">Let’s connect</h2>
        <p className="mt-[18px] max-w-[36ch] text-[1.2rem] leading-[1.55] text-moon-soft">
          Have a question about something here? Send me a message and I’ll get back to you.
        </p>
        <Link href="/contact" className="btn btn-lantern mt-[30px]">
          Contact
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <section id="work" className="py-[clamp(88px,12vw,150px)]">
        <div className="wrap">
          <SectionTitle>Recent projects</SectionTitle>
          <div className="flex flex-col gap-24 md:gap-40">
            {work.map((project, index) => (
              <ProjectRow key={project.title} project={project} index={index} />
            ))}
          </div>
          <p className="mt-16 max-w-[640px] text-sm text-lead-soft md:mt-24">These images are test data or illustrative mockups due to client confidentiality.</p>
        </div>
      </section>

      <section id="experience" className="relative isolate overflow-hidden bg-wall-light py-[clamp(88px,12vw,150px)]" style={{ "--ring": "#fbebe4" }}>
        <LeafShadow />
        <TrailingVine className="absolute top-0 right-[2%] h-[150px] md:right-[6%] md:h-[290px]" />
        <div className="wrap relative">
          <SectionTitle>Experience</SectionTitle>
          <ExperienceTimeline jobs={[...experience].sort((a, b) => isCurrent(a) - isCurrent(b) || startValue(a.dates) - startValue(b.dates))} />
        </div>
      </section>

      <HowIWork />
      <Volunteering />
      <LetsConnect />
    </>
  );
}
