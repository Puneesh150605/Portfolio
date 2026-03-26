import "dotenv/config";
import mongoose from "mongoose";
import Portfolio from "./models/Portfolio.js";
import { connectDb } from "./db.js";

const data = {
  slug: "main",
  profile: {
    name: "Puneesh Hingorani",
    headline: "Computer Science Undergraduate · Full-Stack & Web Enthusiast",
    bio: "B.Tech CSE student at Lovely Professional University with a passion for building responsive, user-centric web applications. I enjoy combining solid fundamentals in data structures and algorithms with modern JavaScript ecosystems to ship performant interfaces and reliable backends.",
    email: "puneeshhingorani@gmail.com",
    phone: "+91-7891408828",
    location: "Punjab, India",
    avatarInitials: "PH",
    cvUrl: "/api/cv",
  },
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/puneesh-hingorani/", icon: "linkedin" },
    { label: "GitHub", url: "https://github.com/Puneesh150605", icon: "github" },
    { label: "Email", url: "mailto:puneeshhingorani@gmail.com", icon: "mail" },
  ],
  skills: [
    {
      category: "Languages",
      items: ["C++", "C", "HTML", "CSS", "JavaScript", "PHP"],
    },
    {
      category: "Frameworks",
      items: ["Tailwind CSS", "React", "Express.js"],
    },
    {
      category: "Backend & Databases",
      items: ["Node.js", "MySQL", "MongoDB", "Mongoose"],
    },
    {
      category: "Tools & Platforms",
      items: ["Linux", "GitHub", "Git"],
    },
    {
      category: "Soft Skills",
      items: [
        "Problem-Solving",
        "Team Collaboration",
        "Critical Thinking",
        "Leadership",
        "Adaptability",
      ],
    },
  ],
  projects: [
    {
      title: "BloodLink",
      period: "Mar 2025 – May 2025",
      techStack: "HTML, CSS, JavaScript, PHP, MySQL",
      githubUrl: "https://github.com/Puneesh150605",
      summary:
        "A responsive platform connecting blood donors with recipients, focused on intuitive UI/UX and map-based discovery.",
      highlights: [
        "Developed a user-centric interface with reusable front-end components and clear navigation.",
        "Integrated Google Maps API and geolocation to visualize blood banks and donors with interactive search.",
        "Implemented real-time donor availability and location-based search with optimized MySQL queries (~25% faster loads).",
      ],
      order: 1,
    },
    {
      title: "Glam Up",
      period: "Apr 2025 – May 2025",
      techStack: "HTML, Tailwind CSS, JavaScript, APIs",
      githubUrl: "https://github.com/Puneesh150605",
      summary:
        "Interactive virtual makeup try-on using image upload or webcam, with a roadmap toward AI and social features.",
      highlights: [
        "Built DOM-driven interactions for live preview of customized looks.",
        "Outlined upgrades: AI makeup API, beauty assistant chatbot, social sharing, and saved user styles.",
        "Tuned assets and rendering for smoother UX and ~30% performance improvement.",
      ],
      order: 2,
    },
  ],
  education: [
    {
      org: "Lovely Professional University",
      location: "Punjab, India",
      title: "Bachelor of Technology — Computer Science and Engineering",
      detail: "CGPA: 6.75",
      period: "Aug 2023 – Present",
      bullets: [],
    },
    {
      org: "Central Academy",
      location: "Jaipur, Rajasthan",
      title: "Intermediate",
      detail: "Percentage: 67%",
      period: "Apr 2022 – Mar 2023",
      bullets: [],
    },
    {
      org: "Central Academy",
      location: "Jaipur, Rajasthan",
      title: "Matriculation",
      detail: "Percentage: 78%",
      period: "Apr 2020 – Mar 2021",
      bullets: [],
    },
  ],
  training: [
    {
      org: "Lovely Professional University",
      location: "Link (training program)",
      title: "Data Structures and Algorithms using C++",
      detail: "Jun 2025 – Jul 2025",
      period: "Jun 2025 – Jul 2025",
      bullets: [
        "Hands-on, project-based training emphasizing time/space complexity and real-world problem solving.",
        "Implemented a Huffman coding file compression system using greedy algorithms and tree structures (40–60% size reduction).",
        "Strengthened skills through algorithmic challenges and competitive programming.",
      ],
    },
  ],
  certificates: [
    {
      name: "ChatGPT Prompt Engineering",
      issuer: "Infosys",
      period: "Aug 2025",
      linkLabel: "Credential",
      linkUrl: "#",
    },
    {
      name: "Master Generative AI",
      issuer: "Udemy",
      period: "Aug 2025",
      linkLabel: "Credential",
      linkUrl: "#",
    },
    {
      name: "Computational Theory",
      issuer: "Infosys",
      period: "Aug 2025",
      linkLabel: "Credential",
      linkUrl: "#",
    },
    {
      name: "Cloud Computing",
      issuer: "NPTEL",
      period: "Apr 2025",
      linkLabel: "Credential",
      linkUrl: "#",
    },
  ],
  extracurricular: [
    {
      title: "ONE INDIA — 1st Runner-Up",
      period: "May 2025",
      description:
        "College fest: cross-functional teamwork, coordination, and execution under time constraints.",
    },
  ],
};

async function seed() {
  await connectDb();
  await Portfolio.findOneAndUpdate({ slug: "main" }, data, {
    upsert: true,
    new: true,
    setDefaultsOnInsert: true,
  });
  console.log("Portfolio seeded.");
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
