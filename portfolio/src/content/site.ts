/**
 * HARSHENDU GIRI — PORTFOLIO CONTENT
 * Single source of truth for all website content.
 * Update this file whenever your projects, skills or journey evolve.
 */

export type Reveal = 'iris' | 'curtain' | 'wipe' | 'tilt';
export type Art = 'rings' | 'stripes' | 'blocks' | 'waves';
export type Tone = 'lilac' | 'plum' | 'ink' | 'paper';

export interface Project {
  slug: string;
  title: string;
  year: string;
  summary: string;
  problem: string;
  whatIDid: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  image?: string;
  imageAlt?: string;
  reveal: Reveal;
  art: Art;
  tone: Tone;
}

export interface TimelineItem {
  when: string;
  title: string;
  place: string;
  note: string;
}

/* =========================================
   PROJECTS
========================================= */

export const projects: Project[] = [
  {
    slug: 'sic-web-interface',
    title: 'SIC 2026 — Event Platform',
    year: '2026',

    summary:
      'A web platform built for SIC 2026, bringing event information and participant registration together in one accessible experience.',

    problem:
      'Managing event information, participant registrations and multiple competition categories can get complicated. The idea was to create a centralised platform where participants could explore the event and submit their entries without unnecessary friction.',

    whatIDid:
      'Worked on developing the web interface and registration experience. Built responsive sections, connected frontend components with Supabase and worked on event submission workflows. Also explored animations and interactions to make the overall experience more engaging.',

    tech: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Supabase',
      'Framer Motion',
      'GSAP',
    ],

    liveUrl: 'https://sic-new-26.vercel.app/',
    githubUrl: '',

    reveal: 'iris',
    art: 'rings',
    tone: 'plum',
  },

  {
    slug: 'prakriti-sonar',
    title: 'Prakriti Sonar',
    year: '2026',

    summary:
      'An AI-powered bioacoustic exploration project focused on identifying bird species through their sounds, with an emphasis on Indian biodiversity.',

    problem:
      'Bird identification through audio is an interesting but challenging problem. I wanted to explore how machine learning and bioacoustics could help make bird identification more accessible, especially for exploring the diversity of Indian bird species.',

    whatIDid:
      'Explored BirdNET-based bird sound identification, audio processing workflows and species information integration. Worked with Python, FastAPI and audio-processing tools while experimenting with bird sound recordings and datasets. The project is currently under development and has not yet been publicly deployed.',

    tech: [
      'Python',
      'BirdNET',
      'FastAPI',
      'Librosa',
      'Machine Learning',
      'Audio Processing',
    ],

    liveUrl: '',
    githubUrl: '',

    image: '/projects/prakriti-sonar.png',
    imageAlt: 'Mel-spectrogram of a bird audio recording in Prakriti Sonar',

    reveal: 'curtain',
    art: 'stripes',
    tone: 'lilac',
  },

  {
    slug: 'gen-ai-works',
    title: 'GenAI Works',
    year: '2026',

    summary:
      'A collection of hands-on experiments, practical implementations and explorations around Generative AI.',

    problem:
      'Generative AI is evolving quickly, and I believe the best way to understand it is to experiment with it rather than just read about it. This repository is my space to explore concepts, implement ideas and learn through building.',

    whatIDid:
      'Worked on practical Generative AI experiments and implementations, exploring concepts through code and documenting my learning journey. The repository continues to evolve as I explore new ideas and possibilities in AI.',

    tech: [
      'Python',
      'Generative AI',
      'LLMs',
      'Prompt Engineering',
    ],

    liveUrl: '',
    githubUrl: 'https://github.com/HARSHEND12/GEN_AI_Works',

    reveal: 'tilt',
    art: 'blocks',
    tone: 'ink',
  },
];


/* =========================================
   SITE IDENTITY
========================================= */

export const site = {
  name: 'Harshendu Giri',
  firstName: 'Harshendu',

  role: 'Full Stack Developer & GenAI Explorer',

  /** Update this environment variable when deploying to a new domain. */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://hg-portfolio-1.vercel.app'
  ).replace(/\/$/, ''),

  locale: 'en_IN',
  themeColor: '#4B2E6B',

  description:
    'Portfolio of Harshendu Giri — Computer Science undergraduate, full stack developer and Generative AI enthusiast. Explore my projects, experiments, achievements and journey in technology.',


  /* =========================================
     NAVIGATION
  ========================================= */

  nav: [
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],


  /* =========================================
     INTRO ANIMATION
  ========================================= */

  intro: {
    hi: 'Hey there!',
    line: "I'm Harshendu.",
    role: 'I build things for the web and explore AI.',
    skip: 'Skip intro',
  },


  /* =========================================
     AVATAR INTERACTION
  ========================================= */

  avatar: {
    label: 'Say hi to my avatar',

    tapLines: [
      'Hey! Nice to see you here.',
      'You found me!',
      'Curious about what I build?',
      'Still exploring, always building.',
      'Go check out my work!',
    ],
  },


  /* =========================================
     HOME PAGE
  ========================================= */

  home: {
    lead:
      "I'm Harshendu — a Computer Science student who loves building for the web, solving problems and exploring what's possible with AI.",

    leadExtra:
      'From developing full-stack applications to experimenting with Generative AI, I enjoy turning curious ideas into things people can actually use.',

    ctaWork: 'Explore my work',
    ctaContact: "Let's connect",

    storyHeading: 'A little about me',
    storyMore: 'More about my journey',

    workHeading: "Things I've been building",

    workLead:
      'A collection of projects, experiments and ideas that reflect what I enjoy learning and creating.',

    workAll: 'Explore all projects',

    skillsHeading: 'My tech toolbox',

    skillsLead:
      'Technologies I use, learn and experiment with.',

    closingHeading: 'Have an interesting idea?',

    closingLead:
      "I'm always open to discussing projects, opportunities and interesting ideas. Let's connect.",

    closingCta: 'Get in touch',
  },


  /* =========================================
     PERSONAL STORY
  ========================================= */

  story: {
    /** Short version displayed on the homepage. */
    short: [
      "I'm a Computer Science undergraduate who enjoys understanding how things work and turning ideas into real-world projects.",

      'My journey moves between web development, problem-solving and exploring Generative AI. I am still learning, experimenting and figuring out how to build better things every day.',
    ],

    /** Full story displayed on the About page. */
    long: [
      'My journey into technology started with curiosity — wanting to understand what happens behind the screens and how the digital experiences we use every day are actually built. That curiosity gradually turned into a passion for programming and creating things of my own.',

      'I am currently pursuing my B.Tech in Computer Science and Engineering at Hindustan College of Science and Technology. I enjoy working across the web development stack, building interactive interfaces, connecting applications with backend services and exploring new technologies. Along the way, I have worked on projects like SIC 2026 and Prakriti Sonar, while experimenting with Generative AI through hands-on implementations.',

      'Beyond development, I enjoy competitive programming, participating in technical events and collaborating with people who like building things. Being involved in my college’s Byte Club has also helped me grow through coordination, teamwork and taking responsibility.',

      'I am particularly interested in the intersection of software engineering and AI. I do not want to limit myself to just knowing tools or frameworks — I want to understand the fundamentals behind them, solve meaningful problems and keep getting better at what I build. There is a lot more I want to explore, and that is what makes this journey exciting.',
    ],
  },


  /* =========================================
     TECHNICAL SKILLS
  ========================================= */

  skills: [
    'C++',
    'Python',
    'Java',
    'JavaScript',
    'React',
    'HTML & CSS',
    'Node.js',
    'Supabase',
    'SQL',
    'Tailwind CSS',
    'Git & GitHub',
    'Generative AI',
  ] as string[],


  /* =========================================
     EXPERIENCE, LEADERSHIP & ACHIEVEMENTS
  ========================================= */

  experience: [
    {
      when: '2025 – Present',
      title: 'Senior Coordinator',
      place: 'Byte Club',

      note:
        'Taking an active role in coordinating club activities, supporting technical initiatives and collaborating with students to create opportunities for learning, teamwork and development.',
    },

    {
      when: 'GLA Technavya Hackathon',
      title: 'Frontend Developer — PicSecure',
      place: 'GLA University',

      note:
        'Contributed to building PicSecure as a frontend developer, working with the team to bring the project interface to life and turn ideas into an interactive user experience.',
    },

    {
      when: 'Competition Achievement',
      title: 'Winner — Logic Quest 1.0',
      place: 'Engineering Competition',

      note:
        'Secured first place in Logic Quest 1.0, demonstrating logical thinking and problem-solving skills.',
    },

    {
      when: 'Competition Achievement',
      title: '5th Rank — CydoHack',
      place: 'Team Achievement',

      note:
        'Achieved 5th rank as part of a team, contributing to a collaborative technical competition.',
    },

    {
      when: 'International Competition',
      title: 'Round 1 Qualifier',
      place: 'International Physics Competition',

      note:
        'Qualified for Round 1 of the International Physics Competition.',
    },

    {
      when: 'Certification',
      title: 'Python (Basic)',
      place: 'HackerRank',

      note:
        'Earned the HackerRank Python (Basic) certification, demonstrating foundational knowledge of Python programming.',
    },

    {
      when: 'Workshop',
      title: 'Generative AI Workshop',
      place: 'Technical Learning',

      note:
        'Participated in a Generative AI workshop to explore emerging AI concepts and practical applications.',
    },
  ] as TimelineItem[],


  /* =========================================
     EDUCATION
  ========================================= */

  education: [
    {
      when: '2024 – 2028',

      title: 'B.Tech — Computer Science and Engineering',

      place: 'Hindustan College of Science and Technology',

      note:
        'Currently in the 5th semester with a reported GPA of 8.89. Exploring software development, algorithms, artificial intelligence and emerging technologies.',
    },
  ] as TimelineItem[],


  /* =========================================
     WORK PAGE
  ========================================= */

  work: {
    heading: 'Selected Work',

    lead:
      'A few things I have worked on, learned from and enjoyed building. Every project has a story behind it.',

    open: 'Explore project',

    closingHeading: 'Got an idea worth building?',

    closingCta: "Let's talk",
  },


  /* =========================================
     INDIVIDUAL PROJECT PAGE
  ========================================= */

  project: {
    problemHeading: 'The problem',

    didHeading: 'What I did',

    techHeading: 'Built with',

    linksHeading: 'Explore the project',

    live: 'Open the live site',

    code: 'Read the code on GitHub',

    next: 'Next project',

    back: 'All work',
  },


  /* =========================================
     ABOUT PAGE
  ========================================= */

  about: {
    heading: 'Beyond the code',

    lead:
      'A Computer Science student, a curious builder and someone who believes there is always something new to learn.',

    experienceHeading: 'Leadership & achievements',

    educationHeading: 'My education',

    skillsHeading: 'Technologies I work with',

    closingHeading: 'Always happy to connect.',

    closingCta: 'Say hello',
  },


  /* =========================================
     CONTACT PAGE
  ========================================= */

  contact: {
    heading: "Let's connect",

    lead:
      "Have an interesting project, an opportunity, or just want to talk about technology? I'd love to hear from you.",

    email: 'hgiri1957@gmail.com',

    github: 'https://github.com/HARSHEND12',

    linkedin:
      'https://www.linkedin.com/in/harshendu-giri-009445358/',

    formName: 'Your name',

    formMessage: "Tell me what's on your mind...",

    formSend: 'Open in my email app',

    copy: 'Copy email',

    copied: 'Copied!',

    notSet: "My email address isn't added yet.",
  },


  /* =========================================
     FOOTER
  ========================================= */

  footer: {
    line: 'Designed with curiosity. Built with code. Always learning.',

    top: 'Back to top',
  },


  /* =========================================
     404 PAGE
  ========================================= */

  notFound: {
    heading: "I couldn't find that page.",

    body:
      'It may have moved, or the link has a typo. The home page is a safe place to start.',

    cta: 'Take me home',
  },


  /* =========================================
     ERROR PAGE
  ========================================= */

  error: {
    heading: 'Something went wrong.',

    body:
      'The page failed to load. Try again, and if it keeps happening, come back in a little while.',

    cta: 'Try again',
  },
};


/* =========================================
   UTILITY FUNCTIONS
========================================= */

/** A value counts as missing while it still contains the [TODO] marker. */
export const isTodo = (value?: string): boolean =>
  !!value && value.includes('[TODO]');


/** Returns a usable link, or undefined while the value is still a [TODO]. */
export const realLink = (value?: string): string | undefined =>
  value && !isTodo(value) ? value : undefined;


/** Find a project using its URL slug. */
export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);


/** Background colour mapping for contrasting project sections. */
export const SHEET_FOR_TONE: Record<Tone, Tone> = {
  plum: 'lilac',
  lilac: 'plum',
  ink: 'paper',
  paper: 'ink',
};


/** Social links that are filled in (skips empty or TODO links). */
export const socialLinks = () =>
  [
    { label: 'GitHub', href: realLink(site.contact.github) },
    { label: 'LinkedIn', href: realLink(site.contact.linkedin) },
  ].filter(
    (s): s is { label: string; href: string } => !!s.href
  );