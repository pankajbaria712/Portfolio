import { FiCloud, FiCode, FiLayers, FiServer, FiTerminal } from "react-icons/fi";
import { SkillsInfo } from "../../constants";

const categoryIcons = {
  Frontend: FiLayers,
  "Backend & Database": FiServer,
  "Programming Languages": FiCode,
  "Tools & AI": FiTerminal,
};

const Skills = () => (
  <section
    id="skills"
    className="relative overflow-hidden bg-skills-gradient px-6 py-20 font-sans sm:px-10 sm:py-24 lg:px-[10vw]"
  >
    <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#8245ec]/10 blur-[100px]" />
    <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />

    <div className="relative mx-auto max-w-6xl">
      <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#8245ec]/30 bg-[#8245ec]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c5a9ff]">
          What I work with
        </span>
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Skills &amp; <span className="text-[#a77af5]">Expertise</span>
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
          Technologies and tools I use to build modern web applications and
          explore AI-powered solutions.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        {SkillsInfo.map((category) => {
          const CategoryIcon = categoryIcons[category.title] || FiCode;

          return (
            <article
              key={category.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0919]/80 p-5 shadow-[0_16px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#8245ec]/50 hover:shadow-[0_20px_55px_rgba(130,69,236,0.14)] sm:p-7"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#8245ec]/10 blur-3xl transition duration-300 group-hover:bg-[#8245ec]/20" />

              <div className="relative mb-6 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#8245ec]/25 bg-[#8245ec]/10 text-lg text-[#b99af7]">
                    <CategoryIcon aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white sm:text-xl">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Technologies I use
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-slate-400">
                  {category.skills.length} skills
                </span>
              </div>

              <ul className="relative grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex min-h-12 min-w-0 items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-2.5 py-2 transition duration-200 hover:border-[#8245ec]/40 hover:bg-[#8245ec]/[0.08] sm:gap-2.5 sm:px-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06]">
                      {skill.logo ? (
                        <img
                          src={skill.logo}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="h-5 w-5 object-contain sm:h-6 sm:w-6"
                        />
                      ) : (
                        <FiCloud
                          aria-hidden="true"
                          className="h-5 w-5 text-slate-300 sm:h-6 sm:w-6"
                        />
                      )}
                    </span>
                    <span className="truncate text-xs font-medium text-slate-300 sm:text-sm">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
