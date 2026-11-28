import {
  FiArrowUpRight,
  FiBookOpen,
  FiCheck,
  FiClock,
  FiCode,
  FiCpu,
  FiGitBranch,
  FiTarget,
} from "react-icons/fi";
import "./LearningJourney.css";

const learningAreas = [
  { label: "MERN Stack Development", icon: FiCode },
  { label: "Data Structures & Algorithms", icon: FiGitBranch },
  { label: "Generative AI", icon: FiCpu },
  { label: "Frontend and Backend Development", icon: FiBookOpen },
  { label: "Aptitude and Problem Solving", icon: FiTarget },
];

const takeaways = [
  "Project structuring and clean code practices",
  "Git and GitHub workflow",
  "Application deployment",
  "Practical development through assignments and projects",
];

const LearningJourney = () => (
  <section
    id="learning"
    className="relative overflow-hidden px-6 py-20 font-sans sm:px-10 sm:py-24 lg:px-16"
  >
    <div className="pointer-events-none absolute -left-36 top-20 h-80 w-80 rounded-full bg-[#8245ec]/10 blur-[110px]" />
    <div className="pointer-events-none absolute -right-36 bottom-0 h-80 w-80 rounded-full bg-fuchsia-500/[0.08] blur-[110px]" />

    <div className="relative mx-auto max-w-6xl">
      <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#8245ec]/30 bg-[#8245ec]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c5a9ff]">
          Learning in progress
        </span>
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Learning Journey &amp;{" "}
          <span className="text-[#a77af5]">Professional Training</span>
        </h2>
      </header>

      <article className="learning-feature-card relative overflow-hidden rounded-[2rem] border border-[#a77af5]/25 bg-[#0b0919]/90 shadow-[0_24px_80px_rgba(70,35,130,0.2)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(130,69,236,0.18),transparent_48%),linear-gradient(135deg,rgba(130,69,236,0.08),transparent_55%)]" />
        <div className="pointer-events-none absolute -right-20 top-24 h-64 w-64 rounded-full bg-[#8245ec]/15 blur-[90px]" />

        <div className="relative grid gap-9 p-6 sm:p-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:p-12">
          <div className="flex flex-col">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#a77af5]/30 bg-[#8245ec]/15 text-2xl text-[#c5a9ff] shadow-[0_0_30px_rgba(130,69,236,0.18)]">
                  <FiBookOpen aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#b99af7]">
                    Institution
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                    Sheryians Coding School
                  </h3>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
                Currently Enrolled
              </span>
            </div>

            <h4 className="mt-8 text-2xl font-bold leading-tight text-white sm:text-3xl">
              Job Ready Cohort <span className="text-[#b99af7]">2.0</span>
            </h4>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <FiClock
                  aria-hidden="true"
                  className="text-[#b99af7]"
                />
                2025 – Present
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span>Full-Stack Web Development &amp; AI-Powered Learning</span>
            </div>

            <p className="mt-6 text-sm leading-7 text-slate-300 sm:text-base">
              Enrolled in an industry-focused training program to strengthen my
              software development skills through structured learning,
              practical assignments, mentorship and project-based development.
            </p>

            <div className="mt-7 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Mentorship
              </p>
              <p className="mt-2 text-sm leading-6 text-white">
                Harsh Vandana Sharma
                <span className="text-slate-400">
                  {" "}
                  – CEO &amp; Founder, Sheryians Coding School
                </span>
              </p>
            </div>

            <a
              href="https://www.sheryians.com/courses/2-0-job-ready-ai-powered-cohort"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8245ec] to-[#a450e8] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(130,69,236,0.3)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(130,69,236,0.42)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c5a9ff]"
            >
              Explore the official cohort
              <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>

          <div className="flex flex-col gap-7">
            <section aria-labelledby="learning-areas-heading">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-gradient-to-b from-[#c5a9ff] to-[#8245ec]" />
                <h4
                  id="learning-areas-heading"
                  className="text-base font-semibold text-white sm:text-lg"
                >
                  Learning areas
                </h4>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {learningAreas.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#a77af5]/20 bg-[#8245ec]/[0.08] px-3 py-2.5 text-xs font-medium text-[#e2d5ff] sm:text-sm"
                  >
                    <Icon
                      aria-hidden="true"
                      className="shrink-0 text-[#b99af7]"
                    />
                    {label}
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="key-takeaways-heading"
              className="rounded-2xl border border-white/[0.08] bg-[#100d24]/75 p-5 sm:p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8245ec]/15 text-[#c5a9ff]">
                  <FiCheck aria-hidden="true" />
                </span>
                <h4
                  id="key-takeaways-heading"
                  className="text-base font-semibold text-white sm:text-lg"
                >
                  Key takeaways
                </h4>
              </div>
              <ul className="space-y-3.5">
                {takeaways.map((takeaway) => (
                  <li
                    key={takeaway}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                  >
                    <FiCheck
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-[#b99af7]"
                    />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </div>
  </section>
);

export default LearningJourney;
