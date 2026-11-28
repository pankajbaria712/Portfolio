import { experiences } from "../../constants";
import "./Experience.css";

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-skills-gradient px-6 py-20 font-sans sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center sm:mb-14">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.24em] text-purple-300">
            Career journey
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Roles where I have built, learned, and delivered meaningful work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {experiences.map((experience, index) => (
            <article
              key={experience.id}
              className="experience-card rounded-2xl border border-white/10 bg-[#100d24]/80 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.18)] sm:p-8"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white p-2">
                  <img
                    src={experience.img}
                    alt={`${experience.company} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs font-medium uppercase tracking-[0.16em] text-purple-300">
                    {experience.date}
                  </p>
                  <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                    {experience.role}
                  </h3>
                  <p className="mt-1 text-sm text-gray-400">
                    {experience.company}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-gray-300">
                {experience.desc}
              </p>

              <ul
                aria-label="Skills"
                className="mt-5 flex flex-wrap gap-2"
              >
                {experience.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-gray-300"
                  >
                    {skill.trim()}
                  </li>
                ))}
              </ul>

              {experience.project && (
                <a
                  href={experience.project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#8245ec] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#6f35d5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
                >
                  View Live Project
                  <span className="text-purple-200">
                    · {experience.project.name}
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M7.5 4.5h8v8m-.5-7.5-8.5 8.5M14 11.5v3A1.5 1.5 0 0 1 12.5 16h-8A1.5 1.5 0 0 1 3 14.5v-8A1.5 1.5 0 0 1 4.5 5h3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}

              {experience.certificate && (
                <a
                  href={experience.certificate}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-purple-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300"
                >
                  View certificate
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M7.5 4.5h8v8m-.5-7.5-8.5 8.5M14 11.5v3A1.5 1.5 0 0 1 12.5 16h-8A1.5 1.5 0 0 1 3 14.5v-8A1.5 1.5 0 0 1 4.5 5h3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
