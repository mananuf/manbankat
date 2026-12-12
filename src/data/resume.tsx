import { Icons } from "@/components/icons";
import { FileTextIcon, HomeIcon } from "lucide-react";

/**
 * Single source of truth for the site AND the printable /cv page.
 * Update here; both views follow.
 *
 * Deliberately NOT published: phone number, referee contact details,
 * identity documents, transcripts.
 */
export const DATA = {
  name: "Bankat Mananaf Tokkes",
  shortName: "Mananaf",
  initials: "BM",
  url: "https://manbankat.onrender.com",
  location: "Jos, Plateau State, Nigeria",
  locationLink: "https://www.google.com/maps/place/Jos,+Plateau,+Nigeria",
  headline: "Backend & Protocol Engineer diversifying into AI & ML",
  description:
    "I build reliable backend systems and open-source blockchain infrastructure, and I'm now turning that engineering rigour toward machine learning.",
  summary:
    "I'm a Computer & Communications Engineering graduate with five years of professional experience across [public-sector digital services](#work), [regulated financial-data systems](#work) and [open-source distributed infrastructure](#projects). Today I'm a core contributor to **Gean**, a Go implementation of Ethereum's Lean consensus client.\n\nMy work sits where software meets mathematics: cryptographic primitives, consensus algorithms, specification-driven testing and Lean4 formal methods. I'm now deepening that foundation in **artificial intelligence and machine learning**, aiming to understand learning algorithms rigorously and to build intelligent systems that are as dependable as the infrastructure I ship today.",
  avatarUrl: "/me.png",

  stats: [
    { value: "5+", label: "years shipping production software" },
    { value: "10+", label: "merged PRs on an Ethereum consensus client" },
    { value: "49", label: "spec conformance tests passed" },
    { value: "~50", label: "students per cohort taught" },
  ],

  focus: [
    "Machine learning foundations",
    "Trustworthy AI",
    "Applied mathematics & optimisation",
    "Intelligent distributed systems",
    "Formal methods",
  ],

  skills: [
    {
      group: "Languages",
      items: ["Python", "Go", "Rust", "TypeScript", "PHP", "Solidity", "Bash"],
    },
    {
      group: "Data & backend",
      items: [
        "SQL",
        "REST APIs",
        "WebSockets",
        "Real-time data processing",
        "Automated testing",
        "Query optimisation",
      ],
    },
    {
      group: "Maths & systems",
      items: [
        "Cryptographic primitives",
        "Consensus algorithms",
        "Spec-driven testing",
        "Lean4 formal methods",
        "Probability",
        "Numerical analysis",
      ],
    },
    {
      group: "Infrastructure",
      items: ["Linux", "AWS", "Kubernetes", "Docker", "GitHub Actions", "Prometheus"],
    },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/cv", icon: FileTextIcon, label: "CV" },
  ],

  contact: {
    email: "manbankat@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mananuf",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/mananaf-bankat-719b48189",
        icon: Icons.linkedin,
        navbar: true,
      },
      HackMD: {
        name: "Research notes",
        url: "https://hackmd.io/@manbankat",
        icon: Icons.notebook,
        navbar: true,
      },
      email: {
        name: "Email",
        url: "mailto:manbankat@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Gean Labs",
      href: "",
      location: "Remote",
      title: "Blockchain Protocol Engineer (Contract)",
      start: "Jan 2026",
      end: "Present",
      badges: ["Go", "Rust FFI", "Post-quantum crypto"],
      bullets: [
        "Core contributor to **Gean**, a Go implementation of Ethereum's Lean consensus client; merged 10+ pull requests across networking, fork choice and build tooling.",
        "Integrated **XMSS post-quantum signatures** through a Rust foreign-function interface; work validated against 49 specification conformance tests and a five-client interoperability network.",
        "Author technical documentation and research notes for an international open-source engineering community.",
      ],
    },
    {
      company: "Blockfuse Labs",
      href: "",
      location: "Jos, Nigeria",
      title: "Blockchain Protocol Engineer (Contract)",
      start: "Aug 2024",
      end: "Dec 2025",
      badges: ["Go", "Rust", "Leadership"],
      bullets: [
        "Led infrastructure R&D: built **lightEVM** in Go and **Oxidex**, a blockchain indexer in Rust; implemented BLS signatures and KZG polynomial commitments.",
        "Mentored ~10 engineers and taught foundational programming to cohorts of ~50 students.",
        "Led engineering delivery for **Safiri** (USSD cross-border payments) and **Tokkenly**, a USDC-powered utility payment platform improving financial access in Nigeria.",
      ],
    },
    {
      company: "542 Digital",
      href: "https://542.digital",
      location: "London, UK (Remote)",
      title: "Backend Engineer (Contract)",
      start: "Nov 2023",
      end: "Jul 2024",
      badges: ["AWS", "Kubernetes", "Market data"],
      bullets: [
        "Built and maintained 10+ modules processing real-time market data for **World Gold Council** analytics, including NASDAQ, LBMA and Shanghai Gold Exchange feeds.",
        "Implemented currency-conversion algorithms, audit trails and access controls; deployed on AWS and Kubernetes under regulated security requirements.",
      ],
    },
    {
      company: "Top-Notch IT Solutions",
      href: "",
      location: "Walsall, UK (Remote)",
      title: "Back-End Developer (Contract)",
      start: "Oct 2022",
      end: "Oct 2023",
      badges: ["SaaS", "AI product"],
      bullets: [
        "Delivered 5+ production SaaS products, including automated workforce management, real-time data processing and QR-validated ticketing.",
        "Designed, built, tested and maintained **Ticketlify**, an AI-powered event ticketing platform.",
      ],
    },
    {
      company: "Plateau State ICT Development Agency",
      href: "",
      location: "Jos, Nigeria",
      title: "Junior Backend Developer",
      start: "Nov 2021",
      end: "Oct 2022",
      badges: ["GovTech", "Teaching"],
      bullets: [
        "Contributed to the Plateau State Internal Revenue Service digital payment platform, focusing on transaction integrity and operational reliability.",
        "Built public-sector web applications; taught Python, PHP, web technologies and computer fundamentals through the **Code-Plateau** bootcamp.",
      ],
    },
  ],

  /** Shown on /cv only: explains the post-graduation timeline. */
  service: [
    {
      title: "National Youth Service Corps (NYSC), Corps Member",
      location: "Dukku, Gombe State, Nigeria",
      start: "Nov 2020",
      end: "Nov 2021",
      description:
        "Completed Nigeria's compulsory one-year national service, teaching Basic Computer Science at a government secondary school.",
    },
    {
      title: "COVID-19 disruption & independent study",
      location: "Jos, Nigeria",
      start: "Feb 2020",
      end: "Nov 2020",
      description:
        "COVID-19 restrictions delayed NYSC mobilisation after graduation. While awaiting the November 2020 intake I studied Python programming online through the Python Institute.",
    },
  ],

  education: [
    {
      school: "Abubakar Tafawa Balewa University",
      href: "https://atbu.edu.ng",
      degree: "B.Eng. Computer & Communications Engineering",
      grade: "Second Class Honours (Upper Division)",
      location: "Bauchi, Nigeria",
      start: "Sep 2014",
      end: "Feb 2020",
      coursework: [
        { name: "Software Engineering", score: 93 },
        { name: "Probability Theory I", score: 83 },
        { name: "Introduction to AI", score: 82 },
        { name: "Elementary Algebra I", score: 82 },
        { name: "Programming & Knowledge-Based Systems", score: 76 },
        { name: "Calculus I", score: 74 },
        { name: "Soft Computing Techniques", score: 65 },
        { name: "Numerical Analysis I", score: 63 },
      ],
    },
  ],

  projects: [
    {
      title: "Gean",
      kind: "Consensus client",
      dates: "2026 – Present",
      active: true,
      href: "",
      description:
        "Go implementation of Ethereum's Lean consensus client. Networking, fork choice, build tooling and XMSS post-quantum signatures via Rust FFI, all tested against the spec and a five-client devnet.",
      technologies: ["Go", "Rust", "FFI", "XMSS", "Post-quantum"],
      links: [],
    },
    {
      title: "lightEVM",
      kind: "Execution engine",
      dates: "2024 – 2025",
      active: false,
      href: "",
      description:
        "A lightweight Ethereum Virtual Machine implemented in Go, built as part of infrastructure R&D at Blockfuse Labs.",
      technologies: ["Go", "EVM"],
      links: [],
    },
    {
      title: "Oxidex",
      kind: "Data infrastructure",
      dates: "2024 – 2025",
      active: false,
      href: "",
      description:
        "Blockchain indexer written in Rust, built as part of infrastructure R&D at Blockfuse Labs.",
      technologies: ["Rust", "Indexing", "Data infrastructure"],
      links: [],
    },
    {
      title: "Ticketlify",
      kind: "AI product",
      dates: "2022 – 2023",
      active: false,
      href: "",
      description:
        "AI-powered event-ticketing platform with QR validation. Full-stack design, development, testing and maintenance.",
      technologies: ["Backend", "AI", "QR", "SaaS"],
      links: [],
    },
    {
      title: "Tokkenly",
      kind: "Fintech",
      dates: "2024 – 2025",
      active: true,
      href: "https://tokkenly.com",
      description:
        "USDC-powered utility-payment platform designed to improve financial access in Nigeria. Led engineering delivery.",
      technologies: ["USDC", "Payments", "Stablecoins"],
      links: [
        {
          type: "Website",
          href: "https://tokkenly.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Safiri",
      kind: "Fintech",
      dates: "2024 – 2025",
      active: false,
      href: "",
      description:
        "Cross-border payments over USSD, so people on feature phones without internet access can still send money.",
      technologies: ["USSD", "Payments"],
      links: [],
    },
    {
      title: "Microgigs",
      kind: "🏆 1st place: Base Mini-App Batches 2025",
      dates: "2025",
      active: false,
      href: "",
      description:
        "On-chain freelance marketplace. Took first place at Base Mini-App Batches 2025.",
      technologies: ["Base", "On-chain", "Mini-app"],
      links: [],
    },
  ],

  writing: [
    {
      title: "Lean4 + Formal Verification: A Mental Model for the Gean Team",
      href: "https://hackmd.io/@manbankat/HkIJPBB3Ze",
      tag: "Formal methods",
    },
    {
      title: "Gean Devnet-2 Plan: Findings + Implementation",
      href: "https://hackmd.io/@manbankat/SkhD55nuZe",
      tag: "Engineering",
    },
    {
      title: "ZK-SNARK Schemes: An In-Depth Reference",
      href: "https://hackmd.io/@manbankat/Bkzta_RnZg",
      tag: "Cryptography",
    },
    {
      title: "Everything Ethereum Cryptography",
      href: "https://hackmd.io/@manbankat/Sk7tBc7s1l",
      tag: "Cryptography",
    },
    {
      title: "Lean Consensus, Chapter 1: Foundations of Consensus",
      href: "https://hackmd.io/@manbankat/SyFUK6eL-e",
      tag: "Consensus",
    },
    {
      title: "Lean Consensus, Chapter 2: The Time Model",
      href: "https://hackmd.io/@manbankat/SJGj7AeLbg",
      tag: "Consensus",
    },
  ],

  community: [
    {
      title: "Microgigs wins Base Mini-App Batches",
      dates: "2025",
      win: "1st Place",
      description: "On-chain freelance marketplace built and shipped as a Base mini-app.",
    },
    {
      title: "Engineering lead & mentor, Blockfuse Labs",
      dates: "2024 – 2025",
      description:
        "Ran technical sessions, task allocation and delivery; mentored ~10 engineers and taught cohorts of ~50 students.",
    },
    {
      title: "Open-source contributor",
      dates: "Ongoing",
      description: "Contributions to Gean, the Cairo Book and the OnlyDust ecosystem.",
    },
    {
      title: "Instructor, Code-Plateau bootcamp",
      dates: "2021 – 2022",
      description:
        "Designed beginner-focused curriculum and taught Python, PHP, web technologies and computing fundamentals.",
    },
    {
      title: "Computer Science teacher, NYSC",
      dates: "2020 – 2021",
      description:
        "Taught Basic Computer Science at a government secondary school in Dukku, Gombe State.",
    },
  ],
} as const;
