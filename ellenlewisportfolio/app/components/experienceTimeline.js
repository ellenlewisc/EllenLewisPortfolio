"use client";
import { useState } from "react";
import { CodeIcon, DegreeIcon, FlightIcon, LeafIcon, SchoolIcon, TeachIcon } from "./icons";

const timelineIcons = {
  code: CodeIcon,
  flight: FlightIcon,
  school: SchoolIcon,
  teach: TeachIcon,
  leaf: LeafIcon,
  degree: DegreeIcon,
};

const columnGapPx = 32;
const nodeSizePx = 56;

function jobKey(job) {
  return `${job.company}-${job.role}`;
}

function timelineOrg(job) {
  const name = job.company.split(",")[0];
  return job.note ? `${name}, ${job.note}` : name;
}

function JobNote({ job, pointerLeft }) {
  return (
    <div
      role="region"
      aria-live="polite"
      aria-label={`${job.role} at ${timelineOrg(job)}`}
      className="relative rounded-2xl border border-[#eedad3] bg-[#fffaf7] px-6 py-6 shadow-[0_30px_60px_-36px_rgba(59,34,41,0.35)] md:px-9 md:py-8"
    >
      {pointerLeft && (
        <span
          aria-hidden="true"
          className="absolute -top-[9px] h-4 w-4 rotate-45 rounded-tl-[3px] border-t border-l border-[#eedad3] bg-[#fffaf7] transition-[left] duration-300 ease-(--ease-out) motion-reduce:transition-none"
          style={{ left: pointerLeft }}
        />
      )}
      <div key={jobKey(job)} className="enter grid gap-5 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-12">
        {job.points.length > 0 ? (
          <ul className="flex flex-col gap-2.5">
            {job.points.map((point) => (
              <li key={point} className="relative pl-5 leading-[1.65]">
                <span aria-hidden="true" className="absolute top-[0.6em] left-0 h-2 w-2 rounded-full border border-rose-deep bg-[#f7c3cf]" />
                {point}
              </li>
            ))}
          </ul>
        ) : (
          <p className="leading-[1.65]">{job.company}</p>
        )}
        <dl className="flex flex-col gap-3 text-sm md:border-l md:border-[#eedad3] md:pl-8">
          <div>
            <dt className="text-lead-soft">Location</dt>
            <dd className="mt-0.5 font-medium">{job.location}</dd>
          </div>
          {job.tech.length > 0 && (
            <div>
              <dt className="text-lead-soft">Tech</dt>
              <dd className="mt-0.5 leading-[1.6] font-medium">{job.tech.join(", ")}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}

export default function ExperienceTimeline({ jobs }) {
  const current = jobs.find((job) => job.dates.includes("Present")) ?? jobs[jobs.length - 1];
  const [selectedKey, setSelectedKey] = useState(jobKey(current));
  const selectedIndex = jobs.findIndex((job) => jobKey(job) === selectedKey);
  const selected = jobs[selectedIndex];

  const columnWidth = `(100% - ${(jobs.length - 1) * columnGapPx}px) / ${jobs.length}`;
  const pointerLeft = `calc((${columnWidth}) * ${selectedIndex} + ${selectedIndex * columnGapPx + nodeSizePx / 2 - 8}px)`;

  return (
    <>
      <ol className="relative grid grid-cols-1 md:grid-cols-(--cols) md:grid-rows-[repeat(4,auto)] md:gap-x-8" style={{ "--cols": `repeat(${jobs.length}, minmax(0, 1fr))` }}>
        <span
          aria-hidden="true"
          className="bead-strand absolute top-[23px] left-7 hidden h-2.5 md:block"
          style={{ right: `calc(${columnWidth} - ${nodeSizePx / 2}px)` }}
        />
        {jobs.map((job, index) => {
          const Icon = timelineIcons[job.icon];
          const key = jobKey(job);
          const isSelected = key === selectedKey;

          return (
            <li key={key} className="relative min-w-0 pb-7 pl-[72px] last:pb-0 md:row-span-4 md:grid md:grid-rows-subgrid md:pb-0 md:pl-0">
              {index < jobs.length - 1 && <span aria-hidden="true" className="bead-strand-v absolute top-14 bottom-0 left-[23px] w-2.5 md:hidden" />}
              <button
                type="button"
                onClick={() => setSelectedKey(key)}
                aria-pressed={isSelected}
                className="group block min-h-14 w-full cursor-pointer items-start rounded-lg text-left focus-visible:outline-offset-4 md:row-span-4 md:grid md:min-h-0 md:grid-rows-subgrid"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 z-[1] flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-[0_0_0_6px_var(--ring,var(--color-paper))] transition-[transform,background-color,border-color,color] duration-200 ease-(--ease-out) group-active:scale-[0.97] motion-reduce:transition-none md:relative md:mb-5 ${
                    isSelected
                      ? "border-fern bg-fern text-white"
                      : "border-[#e6cfc8] bg-paper text-lead-soft [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-rose [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-rose-deep"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3
                  className={`pt-1 leading-[1.3] font-semibold transition-colors duration-200 md:pt-0 ${
                    isSelected ? "text-fern" : "text-lead [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-rose-deep"
                  }`}
                >
                  {job.role}
                </h3>
                <p className="mt-1 text-sm whitespace-nowrap text-lead-soft tabular-nums">{job.dates}</p>
                <p className="mt-1 text-sm leading-[1.4]">{timelineOrg(job)}</p>
              </button>

              {isSelected && (
                <div className="mt-4 md:hidden">
                  <JobNote job={job} />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-10 hidden md:block">
        <JobNote job={selected} pointerLeft={pointerLeft} />
      </div>
    </>
  );
}
