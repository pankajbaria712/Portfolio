import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import { FiArrowDown, FiDownload } from 'react-icons/fi';
import profileImage from '../../assets/Profile.png';

const About = () => {
  const scrollToProjects = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      style={{ paddingTop: '28px' }}
      className="relative min-h-[calc(100vh-5rem)] px-[7vw] lg:px-[10vw] pb-16 pt-12 md:pt-20 font-sans flex items-center overflow-hidden"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        <div className="relative z-10 order-2 text-center lg:order-1 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8245ec]/30 bg-[#8245ec]/10 px-4 py-2 text-sm font-medium text-[#b99af7] backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Available for opportunities
          </div>

          <p className="mb-3 text-lg font-medium text-slate-300 sm:text-xl">
            Hello, I&apos;m
          </p>
          <h1 className="text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl md:text-7xl">
            Pankaj Baria
          </h1>

          <h2 className="mt-5 min-h-[2.5rem] text-xl font-semibold leading-tight text-[#8245ec] sm:text-2xl md:text-3xl">
            <span className="text-slate-200">I build as a </span>
            <ReactTypingEffect
              text={[
                'Fullstack Developer',
                'AI Enthusiast',
                'React Developer',
                'AI-Enabled Software Dev...',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg lg:mx-0">
           I'm a Computer Engineering student passionate about building modern web applications and AI-powered solutions. I enjoy turning ideas into practical products using modern web technologies, Python, and AI tools. I'm continuously learning, building real-world projects, and growing as a software developer.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <button
              type="button"
              onClick={scrollToProjects}
              className="group flex w-full items-center justify-center gap-2 rounded-full border border-[#8245ec] bg-[#8245ec] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_35px_rgba(130,69,236,0.28)] transition duration-300 hover:-translate-y-1 hover:bg-[#9662ed] sm:w-auto"
            >
              View my work
              <FiArrowDown className="transition-transform duration-300 group-hover:translate-y-1" />
            </button>
            <a
              href="https://drive.google.com/file/d/1PDOVvq_d_7U9RqmWiLYRK4OxyQDTXcWv/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#8245ec]/70 hover:bg-[#8245ec]/10 sm:w-auto"
            >
              <FiDownload />
              Download CV
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6">
            <div>
              <strong className="block text-xl text-white sm:text-2xl">2+</strong>
              <span className="mt-1 block text-xs text-slate-500 sm:text-sm">Live Project</span>
            </div>
            <div>
              <strong className="block text-xl text-white sm:text-2xl">AI + Web</strong>
              <span className="mt-1 block text-xs text-slate-500 sm:text-sm">Development Focus</span>
            </div>
            <div>
              <strong className="block text-xl text-white sm:text-2xl">Python</strong>
              <span className="mt-1 block text-xs text-slate-500 sm:text-sm">Learning & Building</span>
            </div>
          </div>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:mr-0">
          <div className="absolute -inset-8 -z-10 rounded-full bg-[#8245ec]/10 blur-3xl" />
          <div className="absolute right-2 top-12 h-20 w-20 rounded-full border border-[#8245ec]/30" />
          <div className="absolute bottom-16 left-0 h-12 w-12 rounded-full border border-white/10" />

          <Tilt
            className="relative mx-auto"
            tiltMaxAngleX={12}
            tiltMaxAngleY={12}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <div className="relative mx-auto aspect-[4/5] w-[82%] max-w-[390px] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#8245ec]/20 to-white/[0.02] p-2 shadow-[0_30px_80px_rgba(20,10,50,0.55)]">
              <div className="h-full w-full overflow-hidden rounded-[1.5rem]">
                <img
                  src={profileImage}
                  alt="Pankaj Baria"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-2 bottom-2 h-28 rounded-b-[1.5rem] bg-gradient-to-t from-[#050414]/75 to-transparent" />
            </div>
          </Tilt>

          <div className="absolute -bottom-5 left-0 rounded-2xl border border-white/10 bg-[#0d0a20]/90 px-4 py-3 shadow-xl backdrop-blur-md">
            <span className="block text-xs text-slate-400">Focus</span>
            <strong className="mt-1 block text-sm text-white">Scalable web apps</strong>
          </div>
          <div className="absolute -right-1 top-8 rounded-2xl border border-white/10 bg-[#0d0a20]/90 px-4 py-3 shadow-xl backdrop-blur-md">
            <strong className="block text-sm text-white">MERN Stack</strong>
            <span className="mt-1 block text-xs text-slate-400">React · Node · MongoDB</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
