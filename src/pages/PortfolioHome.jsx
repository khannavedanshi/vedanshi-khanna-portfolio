import React, { useEffect, useRef, useState } from 'react';

const MOODS = [
  { id: 'beat', num: '01', label: 'Vibe check', src: '/custom/dance.mp4', status: 'Vibing...' },
  { id: 'coffee', num: '02', label: 'Coffee break', src: '/custom/coffee.mp4', status: 'Brewing coffee...' },
  { id: 'ship', num: '03', label: 'Ship something', src: '/custom/code.mp4', status: 'Shipping code...' },
];

const EXPERIENCE = [
  {
    period: 'Present',
    role: 'Bachelor of Computer Applications (BCA)',
    now: true,
    company: 'IGNOU',
    url: 'https://www.ignou.ac.in',
    location: 'India',
    subtitle: 'Computer Science & Applications',
    description:
      'Coursework: Computer Networks & Network Architecture, Object-Oriented Programming & Software Design, Database Management Systems, Operating Systems & System Architecture.',
  },
  {
    period: 'Dec 2026',
    role: 'AI Tools & Claude Workshop',
    company: 'be10X',
    url: 'https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09972008963',
    location: 'Verified',
    subtitle: 'AI Productivity · Workflow Optimization · AI-Assisted Coding',
    description:
      'Completed the be10X AI Tools & Claude Workshop covering AI Productivity, Workplace Automation, AI Business Applications, AI Workflow Optimization, and coding and debugging with AI.',
  },
  {
    period: 'Certified',
    role: 'Tata Cybersecurity',
    company: 'View Certificate',
    url: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_6a58f33e4bffa9009bdb62a2_1787163477137_completion_certificate.pdf',
    location: 'Security',
    subtitle: 'Authentication · Authorization · Web Security',
    description:
      'Focused on secure web application design, authentication flows, authorization controls, and common web vulnerability mitigation.',
  },
];

const PROJECTS = [
  {
    num: '01',
    status: 'Live',
    accent: true,
    title: 'Taskora',
    url: 'https://taskora-frontend-mu.vercel.app/',
    description:
      'A full-stack task management application built around the Eisenhower Matrix. Developed through AI-assisted coding, it gave me hands-on experience with JavaScript, Node.js, Express, MongoDB, API integration, and application data flow. It also strengthened my ability to understand unfamiliar code, review AI-generated implementations, and debug issues.',
    tags: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    num: '02',
    status: 'Live',
    accent: true,
    title: 'SystemForge',
    url: 'https://system-forge-lac.vercel.app/',
    description:
      'A platform where you can practice creating system design diagrams with an infinite canvas and side-by-side Markdown notes.\n\nI built SystemForge to explore vibe coding. I experimented with turning ideas into structured feature lists, sharing visual references with AI, and guiding it through iterative prompts and feedback to build and refine the application. This project helped me explore how far I could take an idea through a hands-on, AI-driven coding workflow.',
    tags: ['JavaScript', 'HTML5 Canvas', 'Node.js', 'Express.js', 'MongoDB'],
  },
];

const PRACTICE_PROJECTS = [
  {
    title: 'JokeVerse',
    description: 'A random joke generator that helped me become more comfortable with JavaScript.',
  },
  {
    title: 'City Selector',
    description: 'Helped me practise combining loops with DOM manipulation to create interactive functionality.',
  },
  {
    title: 'Spotify Clone',
    description: 'Helped me practise building web interfaces using HTML and CSS, with a focus on layout and styling.',
  },
  {
    title: 'DOM Component',
    description: 'A small component built using JavaScript DOM manipulation, giving me hands-on practice with dynamically selecting, creating, and updating elements.',
  },
  {
    title: 'Background Color Changer',
    description: 'Helped me practise DOM manipulation by dynamically changing page backgrounds.',
  },
  {
    title: 'Night Mode / Bright Mode',
    description: 'Helped me practise implementing theme switching through DOM manipulation.',
  },
  {
    title: 'Clock',
    description: 'Helped me understand and implement JavaScript date and time logic.',
  },
];

const SKILL_GROUPS = [
  {
    num: '02',
    title: 'Frontend & Core Web',
    items: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    num: '03',
    title: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    num: '04',
    title: 'Database & Persistence',
    items: ['MongoDB', 'Mongoose'],
  },
  {
    num: '05',
    title: 'Version Control',
    items: ['Git', 'GitHub'],
  },
  {
    num: '06',
    title: 'CS Fundamentals',
    items: [
      'Computer Networks',
      'Network Architecture',
      'Object-Oriented Programming',
      'Operating Systems',
      'System Architecture',
    ],
  },
];

const AI_SKILLS = [
  'React',
  'JavaScript (ES6+)',
  'HTML5',
  'CSS3',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Mongoose',
  'Git',
  'GitHub',
];

export default function PortfolioHome() {
  const [activeMood, setActiveMood] = useState('hi');
  const [statusText, setStatusText] = useState('');
  const [openExpIndex, setOpenExpIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const videoRefs = useRef({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Play the selected mood video whenever activeMood changes
  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([id, vid]) => {
      if (!vid) return;
      if (id === activeMood) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeMood]);

  const handleMoodClick = (mood) => {
    if (activeMood === mood.id) {
      setActiveMood('hi');
      setStatusText('');
    } else {
      setActiveMood(mood.id);
      setStatusText(mood.status);
    }
  };

  return (
    <div className="min-h-screen bg-black text-[var(--fg)]">
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-white focus:px-3 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>

      {/* Header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 [transition-timing-function:var(--ease-out)] ${
          scrolled
            ? 'border-[var(--line)] bg-black/80 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto grid h-[72px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-10"
        >
          <span className="t-label hidden sm:inline">IND</span>
          <span className="sm:hidden" />
          <a href="#top" aria-label="Back to top" className="block">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <rect
                x="0.75"
                y="0.75"
                width="24.5"
                height="24.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M8.5 7.5L13 18.5L17.5 7.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <div className="flex items-center justify-end">
            <ul className="hidden items-center gap-6 md:flex">
              <li>
                <a href="#experience" className="link-u text-[15px] font-medium tracking-[-0.01em]">
                  Experience
                </a>
              </li>
              <li>
                <a href="#projects" className="link-u text-[15px] font-medium tracking-[-0.01em]">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="link-u text-[15px] font-medium tracking-[-0.01em]">
                  Skills
                </a>
              </li>
              <li>
                <a href="#contact" className="link-u text-[15px] font-medium tracking-[-0.01em]">
                  Contact
                </a>
              </li>
            </ul>
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              data-open={mobileMenuOpen ? 'true' : 'false'}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="hamburger-btn md:hidden"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="border-t border-[var(--line)] bg-black/95 px-5 py-6 backdrop-blur-md md:hidden">
            <ul className="flex flex-col gap-4">
              {['Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-[18px] font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section with Interactive Video Avatar Stage */}
        <section id="top" className="hero-section relative min-h-[100svh] overflow-x-clip">
          <div
            style={{ touchAction: 'pan-y' }}
            className="js-drag hero-drag relative min-h-[100svh] cursor-grab select-none active:cursor-grabbing"
          >
            <div
              tabIndex={0}
              role="group"
              aria-label="Avatar stage. Click or pick a mood to animate."
              onClick={() => {
                setActiveMood('hi');
                setStatusText('');
              }}
              className="js-stage hero-stage absolute right-[-15vw] top-[64px] h-[62svh] w-[calc(62svh*9/16)] sm:left-1/2 sm:right-auto sm:top-1/2 sm:h-[90svh] sm:w-[calc(90svh*9/16)] sm:-translate-x-1/2 sm:-translate-y-1/2"
            >
              <img
                src="/custom/hi.jpg"
                alt="Avatar"
                fetchPriority="high"
                className="stage-fade pointer-events-none absolute inset-0 h-full w-full object-contain"
              />
              <video
                ref={(el) => (videoRefs.current.hi = el)}
                data-id="hi"
                data-on={activeMood === 'hi' ? 'true' : 'false'}
                src="/custom/hi.mp4"
                muted
                loop
                playsInline
                autoPlay
                preload="auto"
                aria-hidden="true"
                className="hero-vid stage-fade pointer-events-none absolute inset-0 h-full w-full object-contain"
              />
              {MOODS.map((mood) => (
                <video
                  key={mood.id}
                  ref={(el) => (videoRefs.current[mood.id] = el)}
                  data-id={mood.id}
                  data-on={activeMood === mood.id ? 'true' : 'false'}
                  src={mood.src}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  className="hero-vid stage-fade pointer-events-none absolute inset-0 h-full w-full object-contain"
                />
              ))}
            </div>

            {/* Pick a mood chips */}
            <div
              className="js-hero-meta hero-chips pointer-events-auto absolute left-5 top-[312px] z-10 flex flex-col items-start gap-2 sm:left-auto sm:right-10 sm:top-[112px] sm:items-end"
              role="group"
              aria-label="Make her do something"
            >
              <p className="t-label mb-1">Pick a mood</p>
              {MOODS.map((mood) => {
                const isSelected = activeMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleMoodClick(mood)}
                    className={`chip group flex items-center gap-3 rounded-full border px-4 py-2 text-[14px] font-medium tracking-[-0.01em] backdrop-blur-sm transition-colors ${
                      isSelected
                        ? 'border-[var(--fg)] bg-[var(--fg)] text-black'
                        : 'border-[var(--line)] bg-black/40 text-[var(--fg)] hover:border-[var(--muted)]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? 'text-black/60' : 'text-[var(--muted)]'
                      }`}
                    >
                      {mood.num}
                    </span>
                    {mood.label}
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 w-1.5 rounded-full border ${
                        isSelected
                          ? 'border-black bg-black'
                          : 'border-[var(--muted)]'
                      }`}
                    />
                  </button>
                );
              })}
              <p className="t-label mt-1 min-h-[1.5em]" role="status" aria-live="polite">
                {statusText}
              </p>
            </div>

            {/* Hero Bottom Typography */}
            <div className="hero-bottom pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 pb-10 sm:px-10 sm:pb-16 sm:pt-[320px]">
              <p className="js-hero-meta t-label absolute left-5 top-[96px] hidden sm:left-10 sm:top-[112px] sm:block">
                India · Lucknow
              </p>
              <div className="grid items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="hero-welcome-wrap mask mb-5">
                    <span className="js-hero-line hero-welcome line text-[15px] font-medium tracking-[-0.01em] text-[var(--accent)] sm:text-[18px]">
                      Welcome to my page
                    </span>
                  </p>
                  <h1
                    aria-label="Vedanshi Khanna"
                    className="t-display hero-title text-[clamp(42px,12.2vw,60px)] sm:text-[clamp(60px,11.2vw,190px)]"
                  >
                    <span className="mask">
                      <span className="js-hero-line line">Vedanshi</span>
                    </span>
                    <span className="mask">
                      <span className="js-hero-line line text-[var(--muted)]">Khanna</span>
                    </span>
                  </h1>
                </div>
                <div className="flex flex-col gap-5 pb-2 lg:col-span-4 lg:col-start-9">
                  <div className="js-hero-meta">
                    <p className="t-label">Freelance Web Developer</p>
                    <p className="t-label mt-5">Availability</p>
                    <p className="mt-2 text-[15px] leading-snug text-[var(--muted)]">
                      Looking to apply my full-stack development skills to real-world projects and
                      build practical solutions.
                    </p>
                  </div>
                  <div className="js-hero-meta hidden sm:block">
                    <p className="t-label">Focus</p>
                    <p className="mt-2 text-[15px] leading-snug text-[var(--muted)]">
                      Node.js, Express.js, MongoDB &amp; Web Security
                    </p>
                  </div>
                  <div className="js-hero-meta pointer-events-auto flex flex-wrap items-center gap-5">
                    <a
                      href="#contact"
                      className="group inline-flex items-center gap-3 rounded-full border border-[var(--line)] px-5 py-3 text-[15px] font-medium transition-[border-color,background-color,color] duration-200 [transition-timing-function:var(--ease-out)] hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-black active:scale-[0.97]"
                    >
                      Let&apos;s chat
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </a>
                    <a
                      href="#experience"
                      className="link-u text-[15px] font-medium text-[var(--muted)] hover:text-[var(--fg)]"
                    >
                      See my journey
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section aria-label="Introduction" className="mx-auto max-w-[1600px] px-5 pt-28 sm:px-10 sm:pt-40">
          <div className="grid gap-8 lg:grid-cols-12">
            <p className="t-label lg:col-span-3">Hey, I&apos;m Vedanshi</p>
            <div className="lg:col-span-9">
              <p className="intro-lead max-w-[30ch] text-[clamp(21px,2.5vw,36px)] font-medium leading-[1.25] tracking-[-0.02em] sm:max-w-[40ch]">
                I&apos;m Vedanshi Khanna, a Full-Stack Developer interested in building applications
                and understanding the engineering behind them.
              </p>
              <p className="t-body mt-8 max-w-[60ch] text-[var(--muted)]">
                I enjoy working across the stack, understanding unfamiliar codebases, debugging
                issues, and exploring how different parts of an application work together.
              </p>
              <ul className="mt-10 flex flex-wrap gap-x-3 gap-y-2" aria-label="What I do">
                {[
                  'Full-Stack Developer',
                  'Node.js & Express',
                  'MongoDB',
                  'REST APIs',
                  'Web Security',
                  'BCA (IGNOU)',
                ].map((tag, idx, arr) => (
                  <li key={tag} className="t-label !text-[12px]">
                    {tag}
                    {idx < arr.length - 1 && <span className="ml-3 text-[var(--line)]">/</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Experience / Education */}
        <section id="experience" className="mx-auto max-w-[1600px] px-5 pt-32 sm:px-10 sm:pt-48">
          <div className="mb-10 flex items-center justify-between sm:mb-14">
            <span className="t-label">(01) Education &amp; Credentials</span>
            <span className="t-label">IGNOU · Present</span>
          </div>
          <div className="mb-14 grid items-end gap-10 sm:mb-20 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="t-h2 text-[clamp(44px,8vw,128px)]">
                <span className="mask">
                  <span className="line">Where I&apos;ve</span>
                </span>
                <span className="mask">
                  <span className="line text-[var(--muted)]">learned.</span>
                </span>
              </h2>
              <p className="t-body mt-8 max-w-[42ch] text-[var(--muted)]">
                Building full-stack web applications with JavaScript, Node.js, Express.js, REST APIs, and MongoDB.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="scene relative overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
                <video
                  src="/custom/work-green.mp4"
                  poster="/custom/work.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Avatar at desk working on laptop"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <ol className="border-b border-[var(--line)]">
            {EXPERIENCE.map((item, idx) => {
              const isOpen = openExpIndex === idx;
              return (
                <li key={item.role} className="border-t border-[var(--line)]">
                  <div className="group relative grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 text-left sm:grid-cols-12 sm:py-7 [&>span]:pointer-events-none [&_.company-link]:pointer-events-auto">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenExpIndex(isOpen ? -1 : idx)}
                      className="absolute inset-0 z-0 cursor-pointer"
                    />
                    <span className="mask col-start-1 row-start-1 sm:col-span-2">
                      <span className="line t-label !text-[13px] transition-colors duration-200 group-hover:!text-[var(--fg)]">
                        {item.period}
                      </span>
                    </span>
                    <span className="mask col-span-2 mt-2 transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:translate-x-2 sm:col-span-5 sm:col-start-3 sm:row-start-1 sm:mt-0">
                      <span className="line text-[clamp(26px,3vw,40px)] font-medium leading-[1.05] tracking-[-0.03em]">
                        {item.role}
                        {item.now && (
                          <span className="t-label ml-3 inline-block translate-y-[-0.35em] align-middle !text-[var(--accent)]">
                            ● Now
                          </span>
                        )}
                      </span>
                    </span>
                    <span className="mask col-span-2 sm:col-span-4 sm:col-start-8 sm:row-start-1">
                      <span className="line text-[16px] font-medium sm:text-[20px] sm:tracking-[-0.01em]">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="company-link relative z-10 underline decoration-[var(--line)] decoration-1 underline-offset-[5px] transition-colors duration-200 hover:decoration-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          {item.company}
                        </a>
                        <span className="text-[var(--muted)]">, {item.location}</span>
                      </span>
                    </span>
                    <span className="col-start-2 row-start-1 justify-self-end sm:col-start-12">
                      <span aria-hidden="true" className="inline-block text-[20px] leading-none">
                        {isOpen ? '−' : '+'}
                      </span>
                    </span>
                  </div>
                  {isOpen && (
                    <div className="overflow-hidden">
                      <div className="grid gap-4 pb-8 sm:grid-cols-12">
                        <div className="sm:col-span-5 sm:col-start-3">
                          <p className="t-label mb-3">{item.subtitle}</p>
                          <p className="t-body max-w-[60ch] text-[var(--fg)]/80">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        {/* Projects */}
        <section id="projects" className="mx-auto max-w-[1600px] px-5 pt-32 sm:px-10 sm:pt-48">
          <div className="mb-10 flex items-center justify-between sm:mb-14">
            <span className="t-label">(02) Projects</span>
            <span className="t-label">02 projects</span>
          </div>
          <div className="mb-14 grid items-end gap-10 sm:mb-20 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="scene relative overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
                <video
                  src="/custom/projects.mp4"
                  poster="/custom/projects.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Avatar on bed building a side project on laptop"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
              <h2 className="t-h2 text-[clamp(44px,8vw,128px)]">
                <span className="mask">
                  <span className="line">Things I&apos;m</span>
                </span>
                <span className="mask">
                  <span className="line text-[var(--muted)]">shipping.</span>
                </span>
              </h2>
              <p className="t-body mt-8 max-w-[42ch] text-[var(--muted)]">
                The after-hours stuff. Products, open source and research I build for fun.
              </p>
            </div>
          </div>

          <ul className="grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
            {PROJECTS.map((proj) => {
              const Inner = (
                <>
                  <div className="flex items-center justify-between">
                    <span className="t-label">
                      <span className={proj.accent ? 'text-[var(--accent)]' : ''}>●</span>{' '}
                      {proj.status}
                    </span>
                    <span className="t-label">{proj.num}</span>
                  </div>
                  <h3 className="mt-14 flex items-center gap-3 text-[clamp(30px,3.2vw,48px)] font-semibold leading-none tracking-[-0.035em] sm:mt-20">
                    {proj.title}
                    {proj.url && (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        aria-hidden="true"
                        className="transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        <path
                          d="M4 10 10 4M5 4h5v5"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                      </svg>
                    )}
                  </h3>
                  <p className="t-body mt-5 max-w-[48ch] whitespace-pre-line text-[var(--muted)]">
                    {proj.description}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1">
                    {proj.tags.map((t) => (
                      <span key={t} className="font-mono text-[12px] text-[var(--muted)]">
                        {t}
                      </span>
                    ))}
                  </div>
                </>
              );

              return (
                <li key={proj.num}>
                  {proj.url ? (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group block h-full bg-black p-6 transition-colors duration-200 hover:bg-[#0b0b0b] sm:p-9"
                    >
                      {Inner}
                    </a>
                  ) : (
                    <div className="group block h-full bg-black p-6 transition-colors duration-200 sm:p-9">
                      {Inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Other Practice Projects */}
          <div className="mt-16 border-t border-[var(--line)] pt-12">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">
                Other Practice Projects
              </h3>
              <p className="t-body max-w-[54ch] text-[var(--muted)]">
                I&apos;ve also built smaller projects to strengthen my web development fundamentals:
              </p>
            </div>
            <ul className="grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
              {PRACTICE_PROJECTS.map((item, idx) => (
                <li key={item.title} className="bg-black p-6">
                  <span className="t-label">0{idx + 1}</span>
                  <h4 className="mt-4 text-[18px] font-semibold tracking-[-0.02em]">
                    {item.title}
                  </h4>
                  <p className="t-body mt-2 text-[14px] text-[var(--muted)]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
            <p className="t-body mt-6 max-w-[64ch] text-[var(--muted)]">
              These smaller projects gave me opportunities to practise core web development concepts
              by implementing them myself.
            </p>
          </div>
        </section>

        {/* Skills / Toolkit */}
        <section id="skills" className="mx-auto max-w-[1600px] px-5 pt-32 sm:px-10 sm:pt-48">
          <div className="mb-10 flex items-center justify-between sm:mb-14">
            <span className="t-label">(03) Toolkit</span>
            <span className="t-label">6 groups</span>
          </div>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="t-h2 text-[clamp(44px,8vw,128px)]">
                <span className="mask">
                  <span className="line">What I</span>
                </span>
                <span className="mask">
                  <span className="line text-[var(--muted)]">work with.</span>
                </span>
              </h2>
              <div className="scene relative mx-auto mt-10 overflow-hidden lg:mx-0" style={{ aspectRatio: '9 / 16', maxWidth: '300px' }}>
                <video
                  src="/custom/code.mp4"
                  poster="/custom/code.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Avatar standing and coding on laptop"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="skill-ai relative overflow-hidden border border-[var(--line)] bg-[#060606] p-5 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="t-label !text-[var(--accent)]">
                    <span
                      aria-hidden="true"
                      className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-[var(--accent)] align-middle"
                    />
                    01 / Core Stack
                  </p>
                  <span className="t-label">{AI_SKILLS.length}</span>
                </div>
                <p className="mt-3 max-w-[48ch] text-[14px] leading-[1.55] text-[var(--muted)] sm:text-[15px]">
                  Full-stack JavaScript, HTML5 &amp; CSS3, Node.js, Express.js, MongoDB &amp; Mongoose,
                  and Git / GitHub version control.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Core Stack & Security">
                  {AI_SKILLS.map((skill) => (
                    <li
                      key={skill}
                      className="skill-pill rounded-full border border-[var(--line)] px-3.5 py-1.5 text-[14px] font-medium tracking-[-0.01em] text-[var(--fg)] sm:text-[15px]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-px grid gap-px bg-[var(--line)] sm:grid-cols-2">
                {SKILL_GROUPS.map((grp) => (
                  <div
                    key={grp.num}
                    className="bg-[var(--bg)] py-6 sm:p-6 sm:pl-0 sm:even:pl-6"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="t-label !text-[var(--fg)]">
                        {grp.num} / {grp.title}
                      </p>
                      <span className="t-label">{grp.items.length}</span>
                    </div>
                    <ul
                      className="mt-4 flex flex-wrap gap-x-1.5 gap-y-1 text-[17px] font-medium leading-[1.45] tracking-[-0.01em] sm:text-[18px]"
                      aria-label={grp.title}
                    >
                      {grp.items.map((item, i) => (
                        <li
                          key={item}
                          className="text-[var(--fg)]/85 transition-colors duration-150 hover:text-[var(--fg)]"
                        >
                          {item}
                          {i < grp.items.length - 1 && (
                            <span className="text-[var(--muted)]/60">,</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-16">
                <p className="t-label mb-4">Certifications</p>
                <ul className="border-b border-[var(--line)]">
                  <li className="border-t border-[var(--line)] py-4">
                    <a
                      href="https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_6a58f33e4bffa9009bdb62a2_1787163477137_completion_certificate.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-baseline justify-between transition-colors hover:text-[var(--accent)]"
                    >
                      <span className="text-[18px] font-medium tracking-[-0.01em] sm:text-[20px]">
                        Tata Cybersecurity ↗
                      </span>
                      <span className="t-label">01</span>
                    </a>
                  </li>
                  <li className="border-t border-[var(--line)] py-4">
                    <a
                      href="https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09972008963"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-baseline justify-between transition-colors hover:text-[var(--accent)]"
                    >
                      <span className="text-[18px] font-medium tracking-[-0.01em] sm:text-[20px]">
                        be10X — AI Tools &amp; Claude Workshop ↗
                      </span>
                      <span className="t-label">02</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-[1600px] px-5 pb-24 pt-32 sm:px-10 sm:pt-48">
          <div className="mb-10 flex items-center justify-between sm:mb-14">
            <span className="t-label">(04) Contact</span>
            <span className="t-label">Say hello</span>
          </div>
          <h2 className="t-h2 text-[clamp(44px,8vw,128px)]">
            <span className="mask">
              <span className="line">Let&apos;s build</span>
            </span>
            <span className="mask">
              <span className="line text-[var(--muted)]">together.</span>
            </span>
          </h2>
          <p className="t-body mt-8 max-w-[52ch] text-[var(--muted)]">
            I&apos;m always open to connecting with developers, exchanging ideas, learning from
            different perspectives, and exploring opportunities to contribute to meaningful
            projects.
          </p>
          <div className="mt-14 border-y border-[var(--line)]">
            <div className="grid gap-4 py-7 sm:py-8 lg:grid-cols-12 lg:items-center">
              <p className="t-label lg:col-span-3">Email · click to copy</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 lg:col-span-9">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText('vedanshikhanna5@gmail.com');
                    setCopiedEmail(true);
                    setTimeout(() => setCopiedEmail(false), 2000);
                  }}
                  className="group relative text-left text-[clamp(18px,5vw,22px)] font-medium leading-none tracking-[-0.02em] transition-transform duration-150 [transition-timing-function:var(--ease-out)] active:scale-[0.98] sm:text-[clamp(22px,2.2vw,30px)]"
                  aria-label="Copy vedanshikhanna5@gmail.com to clipboard"
                >
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-left-bottom bg-no-repeat pb-1.5 transition-[background-size] duration-300 [transition-timing-function:var(--ease-out)] group-hover:bg-[length:100%_1px]">
                    vedanshikhanna5@gmail.com
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText('vedanshikhanna5@gmail.com');
                    setCopiedEmail(true);
                    setTimeout(() => setCopiedEmail(false), 2000);
                  }}
                  aria-label="Copy vedanshikhanna5@gmail.com to clipboard"
                  className="relative inline-flex h-9 min-w-[110px] cursor-pointer items-center text-left"
                  aria-live="polite"
                >
                  <span className="t-label rounded-full border border-[var(--line)] px-3 py-2">
                    {copiedEmail ? 'Copied ✓' : 'Copy'}
                  </span>
                </button>
                <a
                  href="mailto:vedanshikhanna5@gmail.com"
                  className="link-u t-label !text-[var(--fg)]"
                >
                  Open in mail ↗
                </a>
              </div>
            </div>
            <div className="grid gap-4 border-t border-[var(--line)] py-7 sm:py-8 lg:grid-cols-12 lg:items-center">
              <p className="t-label lg:col-span-3">Let&apos;s connect</p>
              <ul className="flex flex-wrap gap-2.5 lg:col-span-9">
                <li>
                  <a
                    href="https://linkedin.com/in/vedanshi-khanna-07456839a"
                    target="_blank"
                    rel="noreferrer"
                    className="chip group inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] px-4 py-2 text-[15px] font-medium tracking-[-0.01em]"
                  >
                    LinkedIn
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                      className="transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      <path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/khannavedanshi"
                    target="_blank"
                    rel="noreferrer"
                    className="chip group inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] px-4 py-2 text-[15px] font-medium tracking-[-0.01em]"
                  >
                    GitHub
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                      className="transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      <path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-[1600px] items-center justify-end border-t border-[var(--line)] px-5 py-8 sm:px-10">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="t-label !text-[var(--fg)]"
        >
          Back to top ↑
        </button>
      </footer>
    </div>
  );
}
