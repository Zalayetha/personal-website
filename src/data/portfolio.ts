export interface RoleItem {
  title: string;
  period: string;
  highlights?: string[];
  description?: string;
  skills?: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description?: string;
  highlights?: string[];
  skills?: string[];
  roles?: RoleItem[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
  gpa?: string;
  achievement?: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  embeddedVideo?: string;
  images?: string[];
  /** Shown on the homepage and highlighted on /writing. */
  featured?: boolean;
  /** Groups multi-part posts, e.g. a build log. */
  series?: { name: string; part: number };
}

export interface ProjectDocumentation {
  title: string;
  image: string;
  caption?: string;
  /** Spans two rows on desktop, beside the images that follow it. */
  featured?: boolean;
}

export type ProjectCategory = "professional" | "personal";

export interface Project {
  category: ProjectCategory;
  documentation?: ProjectDocumentation[];
  title: string;
  slug: string;
  tagline: string;
  summary: string;
  image?: string;
  iconName?: "FingerprintPattern" | "ChartScatter" | "VoiceWave" | "Utensils";
  screenshots?: string;
  techStack: string[];
  features: string[];
  links: {
    github?: string;
    live?: string;
    appStore?: string;
    playStore?: string;
  };
  impact: string;
  iveLearned: string;
}

export interface Skill {
  name: string;
  variant: "dark" | "light";
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const experience: Experience[] = [
  {
    company: "C3ARBON",
    role: "Software Engineer",
    period: "March 2026 - Present",
    location: "Indonesia • Remote",
    description:
      "Developing end-to-end full-stack web solutions and carbon accounting tools for sustainability intelligence.",
  },
  {
    company: "Universitas Budi Luhur",
    role: "Staff Programmer",
    period: "September 2023 - March 2026",
    location: "Indonesia • Hybrid",
    roles: [
      {
        title: "Staff Programmer",
        period: "April 2025 - March 2026 · 11 mos",
        description:
          "Led a 3-person engineering team to deliver an internal employee mobile application from architecture to production launch. Maintained student mobile applications serving 5,000+ active users and owned production releases across Google Play and App Store.",
        skills: [
          "Flutter",
          "Dart",
          "Team Leadership",
          "App Store Connect",
          "Play Console",
          "Testing",
        ],
      },
      {
        title: "Junior Programmer",
        period: "September 2023 - April 2025 · 1 yr 8 mos",
        description:
          "Built and launched a native iOS student application in 3 months (4+ star App Store rating). Developed student-facing Android/iOS features and supported production release workflows across Google Play and App Store.",
        skills: ["iOS (Swift / SwiftUI)", "Android", "REST APIs", "Mobile Development"],
      },
    ],
  },
  {
    company: "English Space",
    role: "Web Developer",
    period: "June 2022 - March 2023",
    location: "Indonesia • Remote",
    description:
      "Developed and optimized a responsive landing page for an English language education service to drive prospective student inquiries and course registrations.",
    skills: ["JavaScript", "Web Development", "HTML/CSS", "UI/UX"],
  },
];

export const education: Education[] = [
  {
    institution: "Universitas Budi Luhur",
    location: "Jakarta, Indonesia",
    period: "September 2021 - August 2025",
    degree: "Bachelor of Computer Science, Informatics Engineering",
  },
  {
    institution: "Bangkit Academy led by Google, Tokopedia, Gojek, & Traveloka",
    location: "Indonesia • Remote",
    period: "February 2024 - July 2024",
    degree: "Mobile Developer Cohort",
  },
];

export const certifications: Certification[] = [
  { name: "Dev Certification For Android", issuer: "dev.id" },
  {
    name: "Certification of Completion Bangkit Academy 2024 batch 1",
    issuer: "Google, Tokopedia, Gojek & Traveloka",
  },
  {
    name: "English for Business Communication (92%)",
    issuer: "The British Institute",
  },
  {
    name: "Docker Foundations Professional Certificate",
    issuer: "Docker",
  },
  {
    name: "Career Essentials in GitHub Professional Certificate",
    issuer: "GitHub",
  },
  { name: "CyberOps Associate", issuer: "Cisco Networking Academy" },
];

export const publication: Publication = {
  title: "IMPLEMENTASI SISTEM VERIFIKASI E-KTP BERBASIS OCR DAN CNN UNTUK ADMINISTRASI AKADEMIK",
  authors: "Sofjan, M. Z. Z., & Soetanto, H. (2025)",
  venue:
    "Prosiding Seminar Nasional Mahasiswa Fakultas Teknologi Informasi (SENAFTI), 4(2), 269–278",
  url: "https://senafti.budiluhur.ac.id/senafti/article/view/1624",
};

export const hardSkills: Skill[] = [
  { name: "Full-Stack Web Development", variant: "dark" },
  { name: "Mobile Development", variant: "dark" },
  { name: "Project Management", variant: "dark" },
  { name: "UI/UX Design", variant: "dark" },
];

export const softSkills: Skill[] = [
  { name: "Critical Thinking", variant: "light" },
  { name: "Effective Communication", variant: "light" },
  { name: "Leadership", variant: "light" },
];

export const skillGroups: SkillCategory[] = [
  {
    title: "Core Specialties",
    skills: [
      "Full-Stack Web Development",
      "Cross-Platform Mobile Apps",
      "API Design & Integration",
      "UI/UX Implementation",
    ],
  },
  {
    title: "Languages & Frameworks",
    skills: [
      "PHP",
      "Laravel",
      "TypeScript",
      "JavaScript",
      "Python",
      "Dart",
      "Flutter",
      "React / React Native",
      "Astro",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend, Database & DevOps",
    skills: [
      "Node.js",
      "MySQL",
      "PostgreSQL",
      "Supabase",
      "Flask",
      "Docker",
      "Cloudflare",
      "Git & GitHub",
    ],
  },
  {
    title: "Professional Strengths",
    skills: [
      "Critical Thinking",
      "Problem Solving",
      "Product Mindset",
      "Technical Communication",
      "Team Leadership",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "C3ARBON ONE",
    category: "professional",
    slug: "c3arbon",
    documentation: [
      {
        title: "Emissions Dashboard",
        image: "/assets/c3arbon-dashboard.png",
        caption:
          "Scope 1, 2, and 3 emissions performance and emission-entry task compliance, filtered by organization, entity, facility, and period. Shown with mock data.",
      },
      {
        title: "Marketing Landing Page",
        image: "/assets/c3arbon-landing.png",
        caption: "Public marketing site introducing C3ARBON ONE and its product packages.",
      },
    ],
    tagline: "Carbon accounting and sustainability intelligence platform",
    summary: `
      A carbon accounting and sustainability platform that helps
      organizations record, manage, and report their greenhouse gas
      emissions across Scope 1, 2, and 3, from individual facilities
      up to the whole company group.

      I work as a Software Engineer at C3ARBON, an early-stage
      startup, where I own the product end to end: from emission
      entry and emission factor management to reporting, facility
      mapping, and the marketing landing page.
    `,
    impact: `
      I built the core emission management workflow, including
      emission entry for every organization and emission factor
      reporting, giving teams one place to track and report their
      carbon footprint.

      One feature I'm most proud of is automatic emission-factor
      selection for bulk Excel emission imports. An LLM was proposed
      for this, but after analyzing the problem I proposed starting
      simple: a deterministic matcher that compares each row's
      activity description against our emission factor library
      using longest common substring similarity. Rows without a
      confident match are left for the user to choose manually.

      On a labelled benchmark it auto-matched 60–66% of rows with
      ~97% precision, cutting estimated selection and review time
      from ~50 to ~25 minutes per 100 rows (~50%), with zero LLM API
      calls.

      I also designed and built the company's marketing landing
      page.
    `,
    iveLearned: `
      Through this project, I learned to start with the simplest
      solution that can be measured, and to escalate to heavier
      tools like LLMs only when the data says it's needed. I also
      gained experience owning a product end to end, from data
      modeling and backend logic to the public-facing website.
    `,
    image: "/assets/c3arbon-icon.png",
    // Tech stack intentionally hidden for confidentiality.
    techStack: [],
    features: [
      "Emission entry per organization across Scope 1, 2, and 3",
      "Emission factor library and reporting",
      "Automatic emission-factor selection for bulk Excel imports",
      "Facility map for each company group",
      "Emission reporting dashboard",
      "Marketing landing page",
    ],
    links: {
      live: "https://c3arbon-one.com",
    },
  },
  {
    title: "Student Budi Luhur",
    category: "professional",
    slug: "student-budi-luhur",
    tagline: "Academic companion app for university students",
    summary: `
      A cross-platform mobile application used by more than 5,000+
      students at Budi Luhur University to access academic
      information, improving accessibility and student academic
      organization.

      This was a group project initiated as work assignment, where I
      worked as a Mobile Developer responsible for rebuilding the
      application into a unified Flutter codebase and maintaining
      production release.
    `,
    impact: `
      I migrated the existing system from separate native
      applications (Java for Android and Swift/SwiftUI for IOS) into
      Flutter, improving maintainability and accelerating development
      cycles. I also developed a QR-based attendance system that
      reduced manual input errors and streamline attendance
      tracking.

      In addition, I handled deployment to both Google Play Store
      and Apple Store, ensuring compliance with release
      requirements and smooth production rollout. I also optimized
      the Android version by reducing ANR (Application Not
      Responding) occurrences, improving app stability.
    `,
    iveLearned: `
      Through this project, I gained strong experience in production-grade mobile development, cross-platform architecture,
      performance optimization, and end-to-end app deployment
      lifecycle.
    `,
    image: "/assets/student-icon.png",
    techStack: ["Flutter", "Dart", "GetX", "Drift", "Java", "Swift", "SwiftUI"],
    features: [
      "View schedules and assignments",
      "Access grades and transcripts",
      "Campus announcements",
      "Course registration",
      "etc.",
    ],
    links: {
      appStore: "https://apps.apple.com/fi/app/student-budi-luhur/id6478258562",
    },
    screenshots: "/assets/student-bl-poster.png",
  },
  {
    title: "Employee Budi Luhur",
    category: "professional",
    slug: "employee-budi-luhur",
    tagline: "Employee management for university staff",
    summary: `
      A cross-platform mobile application for employees and
      lecturers at Budi Luhur University that provides centralized
      access to employment data and academic-related student
      information, improving administrative efficiency and data
      accessibility.

      This was a group project initiated as work assignment, where I
      served as a Mobile Developer and Team Lead, responsible for
      both technical implementation and coordination of
      development activities.
      `,
    impact: `
      I designed and implemented core application features that
      streamlined administrative workflows and reduced reliance on
      manual processes. I also led the development team by
      coordinating task distribution, maintaining clear communication
      with the system analyst, and ensuring smooth sprint execution.

      In addition, I managed production deployment to both Google
      Play Store and Apple App Store, ensuring stable releases and
      compliance with platform requirements.
    `,
    iveLearned: `
      Through this project, I strengthened my leadership skills in a
      technical environment, improved my ability to manage cross-functional collaboration, and gained experience in delivering
      production grade mobile applications.
    `,
    image: "/assets/employee-icon.png",
    techStack: ["Flutter", "Dart", "GetX"],
    features: [
      "Employee attendance tracking",
      "Student academic management",
      "Teaching schedule announcements",
      "etc",
    ],
    links: {
      appStore: "https://apps.apple.com/app/employee-budi-luhur/id6499570674",
    },
    screenshots: "/assets/employee-bl-poster.png",
  },
  {
    title: "Dyslexia Early Detection",
    category: "professional",
    slug: "dyslexia-early-detection",
    documentation: [
      {
        title: "Subtest Interactive Test Module",
        image: "/assets/dyslexia-subtest.png",
        caption:
          "Teacher-assisted picture naming screening test with real-time error recording and voice instruction replay.",
      },
      {
        title: "Teacher Screening Session Dashboard",
        image: "/assets/dyslexia-dashboard.png",
        caption:
          "Active screening session manager with batch progress monitoring and student completion metrics.",
      },
    ],
    tagline: "Voice-guided cognitive screening mobile app for elementary school educators",
    summary: `
      A mobile application designed to help elementary school
      teachers screen students for early signs of dyslexia through
      13 structured voice-guided interactive tests covering key
      cognitive domains such as rapid naming, phonological awareness,
      and working memory.

      This was a freelance project, where I worked as a Software
      Developer responsible for full product development, UI/UX
      design, and core mobile architecture.
    `,
    impact: `
      I designed and implemented the full UI/UX system tailored
      specifically for children and educators. The application was
      built with 13 interactive test modules, each guided by voice
      interaction to support early learning assessment in children.

      I also coordinated the end-to-end development process by
      managing feature milestones, organizing iterative delivery of
      test modules, and ensuring smooth communication throughout the
      development lifecycle.

      The application provides a structured and accessible way for
      teachers to perform early dyslexia screening, improving early
      detection workflow in educational environments.
    `,
    iveLearned: `
      Through this project, I gained deep experience in product design
      systems, mobile UX for children-focused applications, voice
      interaction integration, and building accessible mobile
      interfaces with React Native and Expo.
    `,
    iconName: "VoiceWave",
    techStack: ["React Native", "Expo", "TypeScript", "Android"],
    features: [
      "13 voice-guided interactive test modules",
      "Rapid naming & phonological awareness screening",
      "Working memory cognitive assessment",
      "Children-centric, accessible UI/UX system",
      "Teacher-assisted screening workflow",
      "Real-time session progress and completion tracking",
    ],
    links: {},
  },
  {
    title: "SisaKu",
    category: "personal",
    slug: "sisaku",
    documentation: [
      {
        title: "Nightly morning brief",
        image: "/assets/sisaku-morning-brief.png",
        featured: true,
        caption:
          "Sent at 22:00 per outlet: yesterday's waste in Rupiah, kg and CO₂e, spikes with causes, and tomorrow's prep with approval flags. Bahasa Indonesia, simulated outlet.",
      },
      {
        title: "Copilot data answer",
        image: "/assets/sisaku-copilot-chart.png",
        caption:
          "A manager asks for March waste; the Copilot queries kitchen-mcp and draws the chart in-process.",
      },
      {
        title: "Tracing in Anvia Lens",
        image: "/assets/sisaku-lens-overview.png",
        caption:
          "Every LLM and tool call is traced in a self-hosted Anvia Lens: 221 traces and 2.3M tokens over 30 days for $0.29, with a 0.0% error rate.",
      },
    ],
    tagline: "AI copilot that tells kitchens how much to cook",
    summary: `
      Commercial kitchens in Indonesia set tomorrow's prep by gut
      feel, and the over-prep ends up in the bin. Indonesia wastes
      23–48 million tons of food a year, worth Rp 213–551 trillion
      (4–5% of GDP, Bappenas), and hotels, restaurants and caterers
      are the second-largest source.

      SisaKu is a solo personal product that tells a kitchen how much
      to cook tomorrow, explains why, and waits for a person's OK. It
      lives in Telegram: staff send a photo of the waste, a nightly
      pipeline writes the morning brief, and managers ask questions
      that are answered from the data with numbers and a chart.

      It is a working prototype running on simulated data for two
      outlets.
    `,
    impact: `
      I built the whole system as a TypeScript monorepo: a nightly
      pipeline on BullMQ (ingest, analyze, forecast, recommend,
      report) that runs at 22:00 per outlet, and a Kitchen Copilot
      agent on Telegram that logs waste and answers data questions.
      Agents reach kitchen data only through two MCP servers I built,
      kitchen-mcp and impact-mcp, and reference knowledge through RAG
      on Qdrant. Every LLM and tool call is traced in Anvia Lens, and
      everything is deployed on a Google Cloud VM.

      The evals run on the simulated data. The forecast has 27.6%
      less error than cooking the same as last week, against a 15%
      target. 20/20 reports use only real numbers, 90% of the AI's
      claims are supported by the data, and 16/16 attempts to trick
      the AI failed. A full nightly run costs about $0.004 per outlet in
      AI calls, because most of the pipeline is fixed code.
    `,
    iveLearned: `
      Through this project, I learned where to draw the line between
      AI judgment and fixed code: the AI explains spikes, adjusts for
      holidays and picks tools, while code does the forecast baseline,
      the Rupiah and CO₂e math, and re-checks every number before a
      report is sent.

      I also learned to treat evals as the gate for every prompt
      change, including calibrating an LLM judge against hand-labelled
      cases, and to design human approval gates so an agent never
      saves, approves or submits anything without a person's tap.
    `,
    iconName: "Utensils",
    techStack: [
      "TypeScript",
      "Anvia SDK",
      "MCP",
      "Hono",
      "BullMQ",
      "PostgreSQL",
      "Drizzle",
      "Qdrant",
      "Redis",
      "Telegram",
      "Anvia Lens",
      "Vitest",
      "Playwright",
      "Google Cloud Platform",
    ],
    features: [
      "Nightly prep forecast per item with an approval gate",
      "Waste spike detection with agent-investigated causes",
      "Telegram copilot for waste photos and data questions",
      "Rupiah and CO₂e waste impact with cited sources",
    ],
    links: {
      github: "https://github.com/Zalayetha/SisaKu",
    },
  },
  {
    title: "E-KTP Verification System",
    category: "personal",
    slug: "ektp-verification",
    tagline: "OCR-based identity card verification",
    summary: `
      A mobile-based system designed to automate the verification
      and validation of Indonesian E-KTP (identity cards), improving
      the efficiency and accuracy of manual identity checking
      processes.

      This was my thesis project, developed as part of research work
      combining mobile development, machine learning, and backend
      engineering to build an end-to-end verification pipeline.
    `,
    impact: `
      I developed a custom Convolutional Neural Network (CNN)
      model for E-KTP classification and verification, achieving 80%
      accuracy and 87.5% precision in detecting valid identity card
      images. The model was deployed using a Flask-based REST
      API to enable server-side inference and seamless integration
      with mobile clients.

      The system was fully integrated with Supabase and
      PostgreSQL for secure authentication and structured data
      storage. I also built the Flutter mobile application that
      communicates with the backend, forming a complete end-to-end verification workflow.
    `,
    iveLearned: `
      Through this project, I gained deep experience in machine
      learning model development, API deployment, and full-stack
      system integration across mobile, backend, and AI
      components.
    `,
    iconName: "FingerprintPattern",
    techStack: ["Flutter", "Dart", "Python", "TensorFlow", "Flask", "Supabase", "PostgreSQL"],
    features: [
      "OCR text extraction from E-KTP",
      "Face verification using CNN",
      "Data validation and verification",
    ],
    links: {
      github: "https://github.com/Zalayetha/verif-ktp",
    },
    screenshots: "/assets/ektp-verification-system-poster.png",
  },
  {
    title: "Santana",
    category: "personal",
    slug: "santana",
    tagline: "Disaster text classification with ML",
    summary: `
      A mobile and machine learning system that classifies disaster-related text and extracts key information such as disaster type,
      location, impact, and time using NLP techniques.

      This was a group college project, developed as part of
      research work at Badan Nasional Penanggulangan Bencana
      (BNPB).

      The system was designed to automate disaster information
      extraction using Natural Language Processing (NLP), improving
      structured understanding of unstructured text data.

      It provides classification and entity extraction using Named
      Entity Recognition (NER) and Indonesian NER (INER), supported
      by a custom-built NLP model.
    `,
    impact: `
      I developed a REST API using Flask to serve the machine
      learning model and enable communication between the mobile
      application and backend system. I also contributed to building
      an interactive Streamlit dashboard to visualize the NLP pipeline
      and model processing flow.

      The system delivered an end-to-end workflow combining
      mobile app, NLP model, backend API, and visualization
      dashboard, demonstrating how AI can be applied to real-world
      disaster information processing.
    `,
    iveLearned: `
      Through this project, I gained experience in NLP model
      development, backend API design, system integration, and
      building explainable AI workflows using visualization tools.
    `,
    iconName: "ChartScatter",
    techStack: ["Flutter", "Dart", "Python", "Streamlit", "Flask"],
    features: [
      "Disaster text classification",
      "Natural language processing",
      "Disaster attribute identification",
    ],
    links: {
      github: "https://github.com/Zalayetha/SANTANA",
    },
    screenshots: "/assets/santana-poster.png",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "2026-retrospective",
    title: "My 2026 Retrospective",
    date: "December 2026",
    excerpt:
      "Starting a service business, Umra, a new fullstack role, leaving Budi Luhur University, and two bootcamps at Devscale Indonesia. A look back at the ups and downs of 2026.",
    tags: ["Retrospective", "CareerGrowth", "Reflection"],
    featured: true,
    content: `2026 is almost over, so I want to take a moment for muhasabah: to look back at what happened this year, what I learned, and what I want to carry into the next one.

It was the busiest year of my life so far. Here's how it went.

### The year at a glance

• **January:** I started a service-based business, then went for Umra at the end of the month.
• **March:** I started a freelance contract as a fullstack engineer at an early-stage startup building carbon accounting software. In the same month, I resigned from my job as a staff programmer at Budi Luhur University and started the Fullstack Engineering bootcamp at Devscale Indonesia.
• **March to July:** Fullstack Engineering bootcamp, alongside work.
• **August to November:** AI Product Engineering bootcamp, also alongside work.
• **December:** still at the startup, with both bootcamps finished. Alhamdulillah.

### Clients come to people, not companies

I started the year planning to build a service-based business. I imagined clients finding the company and the company taking on projects. That's not quite what happened. I did get clients, but they came to me as a person, not as a company. They hired me because they knew me or someone vouched for me, not because of a brand.

At first it felt like the business hadn't worked out. Looking back, it taught me something real: before people trust a company, they trust a person. A business is built on that trust, not the other way around.

### Umra as a reset

Right after starting something ambitious, I went for Umra. Being there made me step back and think about my niyyah, why I was doing all of this in the first place. It's easy to chase work just to feel busy. Umra reminded me that the intention behind the work matters as much as the work itself, and that stepping back to reflect is not wasted time.

### Three projects at once

Around March, for a while, I was working on three projects at the same time: two mobile apps and one fullstack web app. One was a mobile app at Budi Luhur University, one was a dyslexia test app for a client, and the third was the carbon accounting software at the startup. Each used a different stack, so every day meant switching languages, codebases, and ways of thinking.

After I resigned, it went down to two projects, but I added the bootcamps on top. Studying in the evenings after a full day of client work was hard. Some days I felt tired and behind on everything. But the bootcamps often taught me exactly what I needed at work the following week, and that made it worth it.

**What I learned:** context switching costs more than it looks. Working on three things at once doesn't mean doing three times the work. More often, it means doing each one a little worse.

### Leaving the safe job

Resigning from Budi Luhur University was the hardest decision of the year. It was a stable job, and I had grown a lot there. But the load was too much. My role at the startup was fullstack, which was new for me, and I was afraid I couldn't perform well if I kept splitting my attention. I also knew that moving into a new industry meant I had to upskill seriously.

So I chose to focus. Giving up that stability was scary, and I doubted myself many times. But it gave me room to grow into the new role, and I don't regret it.

### The ups and downs

**The downs:** tiredness, pressure, and a constant fear that I wasn't good enough for the new role. Some weeks I felt like I was barely keeping up.

**The ups:** getting clients on my own, growing into a fullstack engineer, finishing both programs at Devscale Indonesia, and the peace of Umra at the start of the year.

### What I'm carrying into 2027

• **Focus:** fewer things at once, done properly.
• **Keep upskilling:** fullstack and AI product engineering are only the beginning.
• **Build trust first:** clients, teammates, and opportunities all come from it.

2026 wasn't easy, but Alhamdulillah, it was a year of growth. Thank you to everyone who supported me along the way. Let's see what 2027 brings.`,
    images: ["/assets/blogs/2026-retrospective/image-1.jpg"],
  },
  {
    slug: "decision-affected-engineering-workflow",
    title: "A Decision That Affected Our Engineering Workflow",
    date: "October 2026",
    excerpt:
      "Left as the only mobile developer maintaining two native apps, I proposed rewriting our student app in Flutter. Here's why, what it cost, and what changed.",
    tags: ["Flutter", "MobileDevelopment", "iOS", "Swift", "EngineeringWorkflow"],
    featured: true,
    content: `When I joined the developer team at Budi Luhur University, I was hired as an Android developer and handed an iOS project.

Fun fact: the interview had focused entirely on Android, so I had no idea I'd be building an iOS app. The assignment was a new student app in Swift and SwiftUI for checking grade history, marking attendance with QR codes, viewing class schedules, and more. I had to teach myself iOS development and, before that, learn how to use a Mac at all.

About two months in, the senior mobile developer resigned. They had been maintaining the university's Android apps, including the Android version of the student app, so I became the only mobile developer at the university, responsible for native apps on two platforms in two languages.

I kept going and shipped the iOS app to the App Store three months after I joined. It was a milestone I was proud of. But it also made the real problem obvious: every feature had to be built twice, every bug had to be found and fixed twice, and there was only one of me.

That's when I proposed rebuilding the student app in Flutter.

The alternative was to keep both native apps and accept that everything would move slowly. I chose Flutter because its performance is close to native on both Android and iOS, so moving to a single codebase wouldn't cost our users much in speed. To get approval, I pitched it to my supervisor with a cost comparison: how much developer time and headcount it would take to keep two native apps versus maintaining one Flutter app. The biggest trade-off was pausing feature work during the rewrite.

I had to learn yet another framework, but Alhamdulillah, it was worth it. A colleague joined to help with the rewrite, which took about four to five months. Once we switched over, the difference was clear: we released more often, features shipped faster, and we saw fewer ANRs (Application Not Responding errors) on Android. We had one codebase, one place to fix bugs, and one release process for both platforms.

Looking back, I still think it was the right call. Pausing features for a few months was worth it to stop doing every piece of work twice. The lesson I took from it wasn't "Flutter is better than native." It was that the right stack depends on the team you actually have, and with one or two mobile developers, two native codebases cost us more than any platform-specific advantage was worth.`,
    images: ["/assets/blogs/decision-affected-engineering-workflow/image-1.jpg"],
  },
  {
    slug: "building-myniyyah-mvp-reactnative",
    title: "Building MyNiyyah #1: From Toxic Productivity to an MVP",
    date: "January 2026",
    excerpt:
      "A journey from toxic productivity to building an MVP for Muslim productivity with prayer tracking and daily journaling.",
    tags: ["ReactNative", "BuildInPublic", "MobileDevelopment", "MVP"],
    series: { name: "Building MyNiyyah", part: 1 },
    content: `Lately, I've developed a habit of journaling at night before going to bed. Honestly, this habit has really helped me reflect on what I achieved during the day and what I need to improve moving forward.

In the past, I was caught in the trap of "Toxic Productivity"—studying and working non-stop around the clock under the illusion of being productive. Whenever I took a break, I felt guilty for not doing something productive, which eventually led to burnout.

Journaling has helped me stay grateful for the small wins that I often overlooked, keeping me from falling back into that toxic productivity cycle.

Then, together with Muhammad Azka Nur Azhim, an idea sparked to build a productivity app tailored for Muslims. The core features we decided to build first are self-reflection (muhasabah) and a prayer tracker.

Users can track their daily prayers and practice muhasabah by writing a daily journal. While journaling, users can also insert relevant Quranic verses or Hadiths from a curated list we provide.

It is still in the MVP development phase, but you can see a short demonstration of how the app works in the video below.`,
    embeddedVideo:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7417196177286148097?compact=1",
  },
  {
    slug: "building-myniyyah-journal-categorization",
    title: "Building MyNiyyah #2: Journal Categories",
    date: "February 2026",
    excerpt:
      "Adding journal categorization to MyNiyyah app. Categories help users recall their spiritual journey and serve as milestones during times of decreased motivation.",
    tags: ["ReactNative", "BuildInPublic", "MobileDevelopment", "MVP"],
    series: { name: "Building MyNiyyah", part: 2 },
    content: `One thing that makes daily journaling significantly more effective is organizing entries into categories.

The reason for categorizing journals is that once you've been writing for more than a week and want to look back to track your progress, navigating through past entries becomes much easier when they are organized properly.

Today's progress on MyNiyyah App is adding categorization support for daily journals.

The categories currently available are Work, Family, Health, and Friends.

The goal with this feature is to help users rekindle their spiritual drive by recalling the joy and fulfillment they experienced during worship, recorded firsthand in their own categorized reflections.

But it doesn't stop there.

When someone experiences "futur" (a spiritual lull or dip in motivation in Islamic tradition), they can revisit their past entries and use them as stepping stones or milestones to rebuild their momentum.`,
    images: [
      "/assets/blogs/building-myniyyah-journal-categorization/image-1.jpg",
      "/assets/blogs/building-myniyyah-journal-categorization/image-2.jpg",
      "/assets/blogs/building-myniyyah-journal-categorization/image-3.jpg",
    ],
  },
  {
    slug: "building-myniyyah-editor-block-system",
    title: "Building MyNiyyah #3: A Block-Based Editor",
    date: "February 2026",
    excerpt:
      "Implementing an Editor Block System for the journaling feature - storing content as array of blocks instead of a single string, similar to Notion.",
    tags: ["ReactNative", "BuildInPublic", "MobileDevelopment", "MVP"],
    series: { name: "Building MyNiyyah", part: 3 },
    content: `Today, I learned about the Block Editor System and implemented it into our journaling feature—similar to how Notion works. Instead of saving content as a single long string, it is stored as an "array of blocks." Each block has its own distinct type and content.

In our implementation, I wanted two initial block types: one block for writing personal journal text, and another specialized block for displaying relevant Quranic or Hadith quotes alongside the entry.

The approach is straightforward: define custom types for journal blocks and verse quote blocks -> instantiate objects using those types -> push them into an array -> and render the array elements dynamically.`,
    embeddedVideo:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7419730208578125824?compact=1",
  },
  {
    slug: "planning-ahead-productivity",
    title: "Planning Ahead for Productivity",
    date: "January 2026",
    excerpt:
      "Why planning tomorrow's schedule before bed is important - it makes mornings more efficient and eliminates the question of 'what should I do today?'",
    tags: ["Productivity"],
    content: `I believe planning tomorrow's schedule the night before is essential. Why? Because when you wake up, everything you set out to accomplish is already mapped out on your calendar. It makes mornings far more efficient since you don't have to spend mental energy asking yourself, "What should I do today?"

Even though not every planned activity always goes strictly according to schedule, taking the time to plan still makes a huge difference.`,
    images: ["/assets/blogs/planning-ahead-productivity/image-1.jpg"],
  },
  {
    slug: "react-native-developer-experience",
    title: "React Native Developer Experience",
    date: "January 2026",
    excerpt:
      "After trying Flutter, Android Native, and iOS Native - React Native with Expo proved to be faster, lighter, and more flexible for development.",
    tags: ["ReactNative", "MobileDevelopment", "DeveloperExperience"],
    content: `Over the past few months, I started experimenting with mobile app development using React Native.

Why React Native? It was actually an unusual reason: at the time, running Flutter, Android Native, or iOS Native was making my personal laptop struggle with performance. So I gave React Native + Expo a shot, hearing that the development workflow was simple and comparatively faster.

After trying it out, it really delivered:
- Faster iteration
- Lighter on system resources
- Highly flexible (with Expo, you can simply scan a QR code from a physical device and test instantly)
- Plentiful documentation and community tutorials

In conclusion, I've been really enjoying developing mobile apps with React Native.

I haven't taken a React Native app all the way to large-scale production yet, so I'm curious how the maintenance experience compares to Flutter, Android Native, and iOS Native. If you have production experience with both, feel free to share your thoughts!`,
    images: ["/assets/blogs/react-native-developer-experience/image-1.jpg"],
  },
  {
    slug: "app-reviews-friday-afternoon",
    title: "Checking App Reviews on a Friday Afternoon",
    date: "September 2025",
    excerpt:
      "Checking the ratings and reviews section of an app I developed - turned out better than expected with many 5-star reviews and helpful suggestions.",
    tags: ["Flutter", "MobileDevelopment"],
    content: `A little Friday afternoon curiosity. On a whim, I opened the "ratings and reviews" section of an app I had been developing. Initially, I was a bit anxious that the reviews might be harsh. Alhamdulillah, it turned out much better than I anticipated—many students left 5-star ratings along with constructive feedback and feature suggestions.

Thank you to all Blutizen (Budi Luhur students) who left 5 stars and shared helpful ideas for improvement. By the way, don't forget to update the Android app as well!`,
    images: ["/assets/blogs/app-reviews-friday-afternoon/image-1.jpg"],
  },
  {
    slug: "vibe-coding-fleet-management",
    title: "Vibe Coding: Fleet Management System",
    date: "August 2025",
    excerpt:
      "Experiment building a fleet management system with Flutter and Firebase using AI assistance - exploring clean architecture concepts while keeping API costs around $20.",
    tags: ["AI", "Flutter", "Firebase", "MobileDevelopment"],
    featured: true,
    images: ["/assets/blogs/vibe-coding-fleet-management/image-1.jpg"],
    content: `A while back, I experimented with building a mobile-based fleet management system with a modest API budget cap of around $20. The outcome was quite satisfying—the application runs smoothly, even though several features could still use refinement.

Architecturally, this project attempts to adopt clean architecture principles, though I'm still learning and evaluating whether every pattern strictly adheres to best practices.

For vehicle tracking, I leveraged the Firebase Realtime Database, even though some vehicle location data in this prototype was simulated rather than live in real time.

What made this project interesting was trusting AI with almost the entire pipeline: from project setup and UI slicing to Google Maps integration.

However, this experiment also served as a clear reminder: while AI is immensely helpful, manual engineering judgment is still indispensable for debugging errors and ensuring the app behaves as expected (case in point: the AI-generated code still had several bugs that required manual intervention).

In my view, AI is an incredibly powerful co-pilot in software development, but by no means a full replacement for engineers.`,
    embeddedVideo:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7363869932113047552?compact=1",
  },
  {
    slug: "prompt-engineering-vs-context-engineering",
    title: "Prompt Engineering vs Context Engineering",
    date: "August 2025",
    excerpt:
      "Lessons from a Software Engineer Growth Community event about the difference between prompt engineering and context engineering.",
    tags: ["AI", "PromptEngineering", "ContextEngineering"],
    featured: true,
    content: `I recently attended an event hosted by the Software Engineer Growth Community titled "Budget-Friendly Claude Code." Even though I hadn't used Claude Code yet, I took away an eye-opening insight: the importance of context engineering.

Here is the key distinction between prompt engineering and context engineering:

1️⃣ Prompt Engineering focuses on how you phrase the instructions given to the AI (such as choosing the exact right phrasing or keywords).

2️⃣ Context Engineering focuses on providing all the necessary surrounding information and environment so the AI can deeply understand the problem and respond effectively.

Up until now, I often spent too much time obsessing over whether my exact wording was perfect, when I should have prioritized supplying comprehensive context so the AI truly understands what I'm aiming to achieve.`,
    images: ["/assets/blogs/prompt-engineering-vs-context-engineering/image-1.jpg"],
  },
  {
    slug: "best-routine-thom-defilet",
    title: "Learning from Thom J. Défilet's Best Routine",
    date: "August 2025",
    excerpt:
      "Discovering Thom J. Défilet's YouTube video about managing daily tasks as a CEO while fulfilling Muslim responsibilities - inspired to create my own modified routine.",
    tags: ["Productivity", "Routine"],
    content: `A few months ago, I was randomly scrolling through videos on YouTube and I found one video that made me curious. It is about the best routine by Thom J. Défilet

He explains how he manages his daily tasks as a CEO while fulfilling his responsibilities as a Muslim. It inspired me to create my own routines as a student and employee.

Alhamdulillah, I am able to consistently follow my routine like Thom, but with a little bit of modification because we are in different situations. 😁

Jazaakallaahu khayran Thom, Salams from Indonesia. 🇮🇩`,
    embeddedVideo: "https://www.youtube.com/embed/uiC3mhmh8AQ?si=ZiakkkOgU3v-b9EH",
  },
  {
    slug: "ektp-ocr-verification-thesis",
    title: "E-KTP OCR Verification System Preview",
    date: "July 2025",
    excerpt:
      "Product preview of a thesis project - E-KTP verification using CNN for classification and Tesseract OCR for text extraction, with database validation.",
    tags: ["AI", "ImageProcessing", "Flutter", "MobileDevelopment"],
    featured: true,
    content: `Putting together a quick product preview of the app I built for my undergraduate thesis, since there wasn't a live demo app available 😁

Here's how the identity card verification pipeline works:
A Convolutional Neural Network (CNN) classifies whether the image is an Indonesian E-KTP (ID card vs. non-ID card) -> Tesseract OCR extracts text from the card image (optimized for national ID number/NIK, name, and gender) -> The system checks the extracted data against the database records for verification and validation.

Implementing OCR on physical ID cards was quite a challenge, especially for complex layout fields like the address. If anyone has tackled similar OCR challenges, I'd love to hear your experiences!`,
    images: [
      "/assets/blogs/ektp-ocr-verification-thesis/image-1.jpg",
      "/assets/blogs/ektp-ocr-verification-thesis/image-2.jpg",
      "/assets/blogs/ektp-ocr-verification-thesis/image-3.jpg",
    ],
  },
];

const postTimestamp = (post: BlogPost) => new Date(`1 ${post.date}`).getTime();

/** Newest first; later series parts win ties within the same month. */
export const sortedBlogPosts: BlogPost[] = [...blogPosts].sort(
  (a, b) => postTimestamp(b) - postTimestamp(a) || (b.series?.part ?? 0) - (a.series?.part ?? 0),
);

export const featuredBlogPosts: BlogPost[] = sortedBlogPosts.filter((post) => post.featured);

export interface BlogSeries {
  name: string;
  parts: BlogPost[];
}

/** Series ordered by their latest part (newest first); parts ordered 1..n. */
export const blogSeries: BlogSeries[] = [
  ...new Set(sortedBlogPosts.flatMap((post) => (post.series ? [post.series.name] : []))),
].map((name) => ({
  name,
  parts: sortedBlogPosts
    .filter((post) => post.series?.name === name)
    .sort((a, b) => (a.series?.part ?? 0) - (b.series?.part ?? 0)),
}));

/** "Building MyNiyyah #2: Journal Categories" -> "Journal Categories" */
export const seriesPartTitle = (post: BlogPost): string => post.title.replace(/^.*?#\d+:\s*/, "");

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/mohammad-zaghy-zalayetha-sofjan/",
  github: "https://github.com/Zalayetha",
  portfolioDeck: "https://pitch.com/v/zaghy-zalayetha-portfolio-ay36yp",
};

export const contact = {
  email: "zaghy@zalsoft.com",
  tagline: "Have a product idea? Let's build it.",
  cta: "Build Your Product",
};

export const about = {
  text: "I help businesses and founders build web and mobile products that solve real problems.",
};

export const hero = {
  name: "Zaghy Zalayetha.",
  tagline: "Software Developer",
  city: "Tangerang City",
  province: "Banten",
  country: "Indonesia 🇮🇩",
  portfolio: "https://bit.ly/portfolio-zaghy",
};
