export const profile = {
  name: "Sangamithra Mayilsamy",
  subtitle: "BE Electronics & Communication Engineering · Entry-Level IT Professional",
  roles: [
    "Python Developer",
    "AI Engineer",
    "Full Stack Developer",
    "Embedded Systems Engineer",
    "AI/ML Enthusiast",
  ],
  email: "sangamithramailsamy@gmail.com",
  phone: "+91 6381147062",
  location: "Tamil Nadu, India",
  summary:
    "Electronics and Communication Engineering graduate with hands-on experience in Python, full-stack development, AI/ML, and embedded systems. Built scalable web applications, FPGA-based real-time systems, and Agentic RAG solutions using Flask, LangGraph, Pinecone, Streamlit, and modern development tools. Seeking entry-level opportunities in AI, Software Development, Data Engineering and Embedded Systems to build impactful, innovative products.",
  socials: {
    github: "https://github.com/sangamithramailsamy",
    linkedin: "https://www.linkedin.com/",
    leetcode: "https://leetcode.com/u/qBmxH1QJvk/",
    grindgram: "https://grindgram.in/profile/sangamithramailsamy",
  },
};

export const experience = [
  {
    role: "Python Full Stack Intern",
    company: "Nano Nino",
    period: "June 2025 – July 2025",
    location: "Coimbatore, Tamil Nadu",
    bullets: [
      "Built a dynamic portfolio web application using Python Flask with RESTful routing and Jinja templating.",
      "Designed responsive front-end interfaces using HTML, CSS and Bootstrap.",
      "Improved mobile compatibility to over 95%.",
      "Used Git and GitHub for version control and deployment.",
    ],
  },
];

export const projects = [
  {
    title: "AI-Powered Compliance Analysis System",
    tags: ["Python", "LangGraph", "Pinecone", "LLMs", "NLP"],
    description:
      "An Agentic RAG platform with a multi-agent workflow — Planner, Retriever, Compliance Agent and Critic — grounded in a Pinecone vector database with a Streamlit UI, full source citation and self-correction loops.",
    features: [
      "Agentic RAG architecture",
      "Multi-agent workflow (Planner · Retriever · Compliance · Critic)",
      "Pinecone vector database",
      "Streamlit UI with source citation",
      "Self-correction loops",
    ],
    accent: "copper",
  },
  {
    title: "Firmware for Airborne Threat Warning System",
    tags: ["VHDL", "Intel Quartus Prime", "FPGA"],
    description:
      "Real-time FPGA firmware fusing multi-sensor input (Camera Link, SFPDP, DDR) with sub-microsecond synchronization — driving zero-frame-loss performance for airborne threat detection.",
    features: [
      "Latency reduced from 45 ms → 12 ms",
      "Multi-sensor data fusion (Camera Link, SFPDP, DDR)",
      "96.5% detection accuracy",
      "2.4 Gbps throughput · zero frame loss",
      "< 1 µs synchronization",
    ],
    accent: "teal",
  },
];

export const skills = [
  { group: "Programming", items: ["Python", "JavaScript", "SQL"] },
  { group: "Web", items: ["HTML", "CSS", "Bootstrap", "Flask", "REST APIs"] },
  { group: "AI / ML", items: ["LangChain", "LangGraph", "Pinecone", "RAG", "LLM", "NLP"] },
  { group: "Tools", items: ["Git", "GitHub", "Streamlit", "VS Code"] },
  { group: "Concepts", items: ["OOP", "Data Structures", "API Integration"] },
];

export const education = [
  {
    school: "Paavai Engineering College — Anna University",
    degree: "B.E. Electronics and Communication Engineering",
    period: "Nov 2022 – May 2026",
    detail: "CGPA 8.4 / 10",
  },
];

export const certifications = [
  { name: "Python Full Stack", issuer: "PYspiders", period: "Jan 2026 – Present" },
  { name: "Internet of Things", issuer: "NPTEL", period: "Elite" },
];

export const achievements = [
  "Silver Medal — Hockey India Junior Women South Zone Championship 2023",
  "Team Captain — South Zone University Competitions (2 consecutive years)",
  "Represented India — All India University Cross Country (10 km)",
];
