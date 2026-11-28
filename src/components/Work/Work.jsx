import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../../constants";

const Work = () => (
  <section
    id="work"
    className="relative overflow-hidden px-6 py-20 font-sans sm:px-10 sm:py-24 lg:px-16"
  >
    <div className="pointer-events-none absolute -left-36 top-24 h-80 w-80 rounded-full bg-[#8245ec]/10 blur-[110px]" />
    <div className="pointer-events-none absolute -right-36 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[110px]" />

    <div className="relative mx-auto max-w-7xl">
      <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#8245ec]/30 bg-[#8245ec]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c5a9ff]">
          Selected work
        </span>
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Projects &amp; <span className="text-[#a77af5]">Experiments</span>
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
          A selection of products and tools I’ve built, from full-stack
          platforms to focused developer utilities.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
        {projects.map((project, index) => {
          const hasLiveLink =
            project.webapp && !project.webapp.startsWith("chrome://");

          return (
            <article
              key={project.id}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b0919]/80 shadow-[0_16px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#8245ec]/50 hover:shadow-[0_20px_55px_rgba(130,69,236,0.14)]"
            >
              <div className="relative aspect-[2/1] overflow-hidden bg-[#070611]">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
                {project.status && (
                  <span className="absolute left-4 top-4 rounded-full border border-[#a77af5]/35 bg-[#160d2b]/90 px-3 py-1 text-xs font-semibold text-[#d8c5ff] backdrop-blur-md">
                    {project.status}
                  </span>
                )}
                <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-[#090714]/75 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur-md">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <ul
                  aria-label={`${project.title} technologies`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} code`}
                      className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-[#8245ec]/50 hover:bg-[#8245ec]/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a77af5]"
                    >
                      <FiGithub aria-hidden="true" className="h-4 w-4" />
                      GitHub
                    </a>
                  )}
                  {hasLiveLink && (
                    <a
                      href={project.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live`}
                      className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#8245ec] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#6f35d5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5a9ff]"
                    >
                      Live demo
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4"
                      />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Work;
