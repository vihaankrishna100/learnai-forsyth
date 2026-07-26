export const socials = {
  instagram: "https://www.instagram.com/LearnAIForsyth/",
  instagramHandle: "@LearnAIForsyth",
  email: "learnai.forsyth@gmail.com",
} as const;

export const services = [
  {
    id: "chatbots",
    title: "Custom AI Chatbots",
    tagline: "Answer questions 24/7",
    description:
      "A chatbot trained on your business or nonprofit — your FAQs, your services, your voice. Embedded on your website or shared as a link, so customers and community members get answers instantly.",
    deliverables: ["Trained on your docs & FAQs", "Embedded on your site or standalone", "Handoff guide + tune-ups"],
    featured: true,
  },
  {
    id: "dashboards",
    title: "Dashboards & Analytics",
    tagline: "Your numbers, one screen",
    description:
      "Sales, donations, volunteers, inventory — pulled out of spreadsheets and into a live dashboard your whole team can read at a glance.",
    deliverables: ["Connects to your sheets & tools", "Live charts and KPIs", "Works on phone and desktop"],
    featured: false,
  },
  {
    id: "resume-builder",
    title: "AI Resume Builder",
    tagline: "Career tools that scale",
    description:
      "An AI-powered resume and cover-letter builder for workforce programs, career centers, and student groups — help more people apply with less staff time.",
    deliverables: ["Guided resume drafting", "Tailors to each job posting", "Built for program cohorts"],
    featured: false,
  },
  {
    id: "automation",
    title: "Workflow Automation",
    tagline: "Stop doing it by hand",
    description:
      "Intake forms that route themselves, email follow-ups that send themselves, monthly reports that write themselves. We automate the busywork.",
    deliverables: ["Form & email automation", "Auto-generated reports", "Connects the tools you already use"],
    featured: false,
  },
  {
    id: "training",
    title: "Team AI Training",
    tagline: "Bring your staff along",
    description:
      "A hands-on workshop at your office or ours — your team leaves knowing which AI tools fit your work and how to use them safely.",
    deliverables: ["Tailored to your industry", "Live demos with your use cases", "Safe-use playbook included"],
    featured: false,
  },
] as const;

export const teamMembers = [
  {
    name: "Vihaan Krishna",
    role: "Co-Founder",
    bio: "Student in Forsyth County working to make AI feel approachable for everyone — students, teachers, and businesses.",
    image: "/team/vihaan-krishna.jpg",
    linkedin: null,
  },
  {
    name: "Shreyas Boddani",
    role: "Co-Founder",
    bio: "Student in Forsyth County helping build LearnAI's programs and bring practical AI education to the community.",
    image: "/team/shreyas-boddani.jpg",
    linkedin: null,
  },
  {
    name: "Naresh Rajesh",
    role: "Co-Founder",
    bio: "Student in Forsyth County helping build LearnAI's programs and bring practical AI education to the community.",
    image: "/team/naresh-rajesh.jpg",
    linkedin: null,
  },
  {
    name: "Open Position",
    role: "Director of Education",
    bio: "We're looking for an educator passionate about bringing AI literacy to students and teachers.",
    image: null,
    linkedin: null,
  },
  {
    name: "Open Position",
    role: "Community Outreach Lead",
    bio: "Help us connect with schools, businesses, and community organizations across Forsyth County.",
    image: null,
    linkedin: null,
  },
];

export const pillars = [
  {
    id: "students",
    title: "Students",
    tagline: "our main focus",
    description:
      "From middle schoolers curious about AI for the first time to high schoolers building real projects — workshops, mentorship, and a community of curious learners.",
    color: "blue",
  },
  {
    id: "teachers",
    title: "Teachers",
    tagline: "bring AI into classrooms",
    description:
      "Practical PD, classroom-ready AI tools, and a growing network of Forsyth educators figuring out AI together.",
    color: "indigo",
  },
  {
    id: "businesses",
    title: "Businesses",
    tagline: "partner + support",
    description:
      "Practical sessions for local Forsyth business owners — understand AI, pick the right tools, stay competitive without the hype.",
    color: "purple",
  },
  {
    id: "government",
    title: "Government",
    tagline: "advocate + grow awareness",
    description:
      "Work with local leaders, schools, and libraries to push for support that makes AI education more accessible.",
    color: "violet",
  },
] as const;

export const values = [
  {
    title: "Learn Together",
    description: "No one figures AI out alone. Workshops, study groups, shared notes — we build the on-ramp as a community.",
  },
  {
    title: "Share Knowledge",
    description: "Everything we make is free — slides, recordings, curriculum. If it helps someone, we publish it.",
  },
  {
    title: "Build Community",
    description: "Forsyth County first. We meet people where they are — schools, libraries, businesses, kitchen tables.",
  },
] as const;

export const openRoles = [
  {
    id: "director-of-education",
    title: "Director of Education",
    audience: "Teachers / Curriculum",
    summary:
      "Lead our K–12 programs. Shape the curriculum, run teacher PD, and help shape what AI literacy looks like in Forsyth schools.",
    looksLike: [
      "You've taught (formally or informally) and can explain hard ideas without jargon",
      "You're comfortable with AI tools — or excited to be",
      "5–8 hours a week, mostly remote with a few in-person workshops",
    ],
  },
  {
    id: "community-outreach-lead",
    title: "Community Outreach Lead",
    audience: "Partnerships",
    summary:
      "Connect LearnAI to schools, libraries, businesses, and civic organizations across Forsyth County. You're the face of LearnAI in the community.",
    looksLike: [
      "You love meeting people and following up",
      "You live in or near Forsyth County",
      "3–6 hours a week, flexible",
    ],
  },
  {
    id: "workshop-volunteer",
    title: "Workshop Volunteer",
    audience: "Students / Workshops",
    summary:
      "Help run our in-person workshops — set up, mentor small groups, answer questions. Great for high school and college students who like AI.",
    looksLike: [
      "You know the basics of how an LLM works (or are learning fast)",
      "You're patient and kind with beginners",
      "A few hours per workshop, no minimum commitment",
    ],
  },
  {
    id: "content-creator",
    title: "Content Creator",
    audience: "Marketing / Social",
    summary:
      "Make the slides, reels, and blog posts that bring LearnAI to more people. If you've done social media for a club or class, you'll fit right in.",
    looksLike: [
      "You're comfortable in Canva, CapCut, Figma, or similar",
      "You can write a sentence without sounding like a press release",
      "2–5 hours a week, fully remote",
    ],
  },
] as const;

export const curriculum = [
  {
    track: "students",
    label: "For Students",
    description:
      "A beginner-friendly path that takes you from 'what even is AI' to building a small project of your own. No coding experience needed to start.",
    modules: [
      {
        id: "s1",
        title: "What AI actually is",
        description: "Strip away the hype. Learn what models, training data, and prompts really mean — in plain English.",
        duration: "45 min",
      },
      {
        id: "s2",
        title: "Talking to AI: the prompt toolkit",
        description: "How to get better answers from Claude, ChatGPT, and other assistants. Examples you can copy and remix.",
        duration: "1 hr",
      },
      {
        id: "s3",
        title: "AI in your everyday tools",
        description: "Notion, Google Docs, Photoshop, Excel — AI features you're already using without noticing.",
        duration: "45 min",
      },
      {
        id: "s4",
        title: "Build your first AI mini-project",
        description: "Pick a problem in your life and use AI to solve a piece of it. No-code first, then we'll show you Python.",
        duration: "2 hr",
      },
      {
        id: "s5",
        title: "AI ethics and limits",
        description: "Where AI gets things wrong, what bias means in models, and how to use AI responsibly in school work.",
        duration: "1 hr",
      },
    ],
  },
  {
    track: "teachers",
    label: "For Teachers",
    description:
      "Classroom-ready training built around the real questions Forsyth teachers are asking us — saving time, supporting students, and staying ahead of the curve.",
    modules: [
      {
        id: "t1",
        title: "AI for lesson planning",
        description: "Use AI to draft lessons, generate differentiated materials, and build rubrics in minutes instead of hours.",
        duration: "1 hr",
      },
      {
        id: "t2",
        title: "Detecting and discussing AI in student work",
        description: "What 'AI detection' tools actually do (and don't), and how to have honest conversations with students about AI use.",
        duration: "45 min",
      },
      {
        id: "t3",
        title: "Hands-on with classroom AI tools",
        description: "Walk through MagicSchool, Khanmigo, Diffit, and Canva AI — pick the few that fit your classroom.",
        duration: "1.5 hr",
      },
      {
        id: "t4",
        title: "Building an AI policy your school can adopt",
        description: "A framework for grade-level or subject-area AI policies that are clear, fair, and easy to teach.",
        duration: "1 hr",
      },
      {
        id: "t5",
        title: "Bringing AI into your subject",
        description: "Subject-specific examples for ELA, math, science, social studies, and electives.",
        duration: "1 hr",
      },
    ],
  },
  {
    track: "businesses",
    label: "For Businesses",
    description:
      "Practical, no-hype guidance for small and mid-sized Forsyth County businesses. Learn what AI can do for you this quarter — not five years from now.",
    modules: [
      {
        id: "b1",
        title: "Where AI saves time in a small business",
        description: "Email, scheduling, marketing copy, customer FAQs — the boring wins that actually move the needle.",
        duration: "1 hr",
      },
      {
        id: "b2",
        title: "Picking the right AI tools (and skipping the rest)",
        description: "How to evaluate AI tools without getting sold. A simple scorecard you can apply to any pitch.",
        duration: "45 min",
      },
      {
        id: "b3",
        title: "AI for marketing — without losing your voice",
        description: "Use AI to draft social posts, blog content, and emails that still sound like your business.",
        duration: "1 hr",
      },
      {
        id: "b4",
        title: "Customer-facing AI: chat, support, and risk",
        description: "When chatbots help, when they backfire, and what to know before you put AI in front of customers.",
        duration: "1 hr",
      },
      {
        id: "b5",
        title: "Data, privacy, and what to never paste into AI",
        description: "Practical rules for keeping customer and business data safe when your team uses AI tools.",
        duration: "45 min",
      },
    ],
  },
] as const;

export const igSlides = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  src: `/ig/slide-${String(i + 1).padStart(2, "0")}.png`,
  alt: `LearnAI Forsyth intro slide ${i + 1}`,
}));

export const blogPosts = [
  {
    slug: "why-ai-literacy-matters",
    title: "Why AI Literacy Matters for Everyone",
    date: "March 20, 2026",
    author: "Vihaan Krishna",
    excerpt:
      "Artificial intelligence is reshaping every industry. Here's why understanding it is no longer optional — and how we're making that education free and local.",
    content: `Artificial intelligence is no longer a distant technology confined to research labs. It's in our phones, our classrooms, our hospitals, and our businesses. Yet most people have never received any formal education about how it works, what it can do, or how to use it responsibly.

That's the gap LearnAI Forsyth was built to fill.

## The Problem

Students graduate without understanding the tools that will define their careers. Teachers feel underprepared to integrate AI into their classrooms. Local businesses are unsure how to adopt AI without losing what makes them great.

## Our Approach

We believe AI education should be:
- **Free** — no one should be priced out of understanding the future
- **Practical** — hands-on workshops, not just lectures
- **Local** — tailored to Forsyth County's schools, businesses, and community

## What's Next

We're launching our first workshop series this spring. Whether you're a student curious about machine learning, a teacher wanting to use AI tools in your classroom, or a business owner wondering what AI can do for you — we have a seat for you.`,
    tags: ["Education", "AI Literacy", "Community"],
  },
  {
    slug: "ai-tools-for-teachers",
    title: "5 AI Tools Every Teacher Should Know in 2026",
    date: "March 15, 2026",
    author: "LearnAI Forsyth Team",
    excerpt:
      "From lesson planning to personalized feedback, these tools are changing how educators work — and they're easier to use than you think.",
    content: `Teaching is one of the most demanding professions, and AI tools are emerging as genuine time-savers — not replacements. Here are five tools worth exploring.

## 1. Claude (Anthropic)
Great for drafting lesson plans, creating differentiated materials, and generating quiz questions at multiple difficulty levels.

## 2. Canva AI
Generate visual aids, presentations, and worksheets with AI assistance built into a tool many teachers already use.

## 3. Khanmigo (Khan Academy)
An AI tutor and teaching assistant designed specifically for educators, with safeguards built for classroom use.

## 4. Diffit
Generate reading materials at any grade level on any topic. Paste in a complex text and get a simplified version in seconds.

## 5. MagicSchool
An all-in-one AI platform built for educators — lesson plans, rubrics, IEP accommodations, and more.

## Getting Started

You don't need to adopt all of these at once. Pick one, try it for a week, and see what changes. We'll be covering all of these in our upcoming Teacher Workshop series.`,
    tags: ["Teachers", "Tools", "EdTech"],
  },
  {
    slug: "ai-for-small-business",
    title: "AI for Small Business: Where to Start",
    date: "March 8, 2026",
    author: "LearnAI Forsyth Team",
    excerpt:
      "You don't need a tech team to benefit from AI. Here's a practical starting point for Forsyth County business owners.",
    content: `Small businesses in Forsyth County are already feeling the pressure to keep up with AI-powered competitors. The good news: you don't need a big budget or a tech team to get started.

## Start with What's Costing You Time

Before picking a tool, ask: what tasks take the most time with the least return? Common answers:
- Writing marketing copy and social posts
- Responding to repetitive customer emails
- Scheduling and admin work
- Generating reports

## Beginner-Friendly Tools

**ChatGPT or Claude** — for drafting emails, marketing content, FAQs
**Zapier with AI** — automate repetitive workflows between apps
**Tidio** — AI-powered customer chat for your website
**Notion AI** — organize your business knowledge and generate documents

## What to Avoid

Don't automate anything customer-facing until you've tested it thoroughly. AI makes mistakes, and trust is hard to rebuild.

## Come to Our Workshop

Our Business AI Workshop covers exactly this — practical, hands-on, no jargon. Register for the next session on our Events page.`,
    tags: ["Business", "Tools", "Beginner"],
  },
];

export const webinars = [
  {
    id: 1,
    title: "Introduction to AI: What It Is and Why It Matters",
    date: "April 10, 2026",
    time: "6:00 PM – 7:30 PM ET",
    host: "Vihaan Krishna",
    description:
      "A beginner-friendly overview of artificial intelligence — how it works, where it's used, and why understanding it matters for students, teachers, and professionals alike.",
    registration: "#",
    free: true,
  },
  {
    id: 2,
    title: "AI Tools for the Modern Classroom",
    date: "April 17, 2026",
    time: "5:00 PM – 6:30 PM ET",
    host: "LearnAI Forsyth Education Team",
    description:
      "Built for K–12 and higher-ed educators. Explore practical AI tools for lesson planning, differentiation, and student feedback — no prior tech experience needed.",
    registration: "#",
    free: true,
  },
  {
    id: 3,
    title: "AI for Business Owners: A Practical Workshop",
    date: "April 24, 2026",
    time: "6:00 PM – 7:30 PM ET",
    host: "LearnAI Forsyth Business Team",
    description:
      "Learn how small and mid-sized businesses are using AI to save time, reduce costs, and serve customers better. Hands-on demos included.",
    registration: "#",
    free: true,
  },
];

export const events = [
  {
    id: 1,
    title: "Spring AI Workshop Series — Kick-Off",
    date: "April 5, 2026",
    time: "10:00 AM – 1:00 PM",
    location: "Forsyth Central High School, Cumming, GA",
    type: "In-Person",
    audience: "Students (Grades 9–12)",
    description:
      "Our flagship in-person workshop for high school students. Build your first AI project, learn about AI careers, and connect with peers who share your curiosity.",
    registration: "#",
    free: true,
  },
  {
    id: 2,
    title: "Teacher Professional Development Day",
    date: "April 12, 2026",
    time: "9:00 AM – 3:00 PM",
    location: "Forsyth County Schools District Office",
    type: "In-Person",
    audience: "K–12 Teachers",
    description:
      "A full-day PD session covering AI literacy, classroom integration strategies, and hands-on practice with education-specific tools. Lunch provided.",
    registration: "#",
    free: true,
  },
  {
    id: 3,
    title: "Business AI Roundtable",
    date: "May 2, 2026",
    time: "6:00 PM – 8:00 PM",
    location: "Cumming City Center",
    type: "In-Person",
    audience: "Business Owners & Professionals",
    description:
      "A collaborative evening for Forsyth County business owners to share experiences, ask questions, and learn from peers who are already using AI in their operations.",
    registration: "#",
    free: true,
  },
  {
    id: 4,
    title: "Summer AI Bootcamp (Ages 13–18)",
    date: "June 15–19, 2026",
    time: "9:00 AM – 4:00 PM daily",
    location: "Location TBD",
    type: "In-Person",
    audience: "Middle & High School Students",
    description:
      "A week-long intensive where students build real AI projects, learn Python basics, explore machine learning, and present their work on the final day.",
    registration: "#",
    free: false,
  },
];
