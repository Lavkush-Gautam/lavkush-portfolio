"use client";

import { useState } from "react";
import { Playfair_Display, DM_Mono } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const skillGroups = [
  {
    category: "Frontend Development",
    icon: "◈",
    skills: [
      { name: "React.js", level: 92 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Framer Motion / GSAP", level: 75 },
      { name: "Redux / Zustand", level: 80 },
    ],
  },
  {
    category: "Backend Development",
    icon: "◉",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 88 },
      { name: "PHP", level: 82 },
      { name: "Laravel", level: 80 },
      { name: "REST API Development", level: 90 },
      { name: "GraphQL", level: 85 },
      { name: "WebSockets / Socket.io", level: 80 },
      { name: "Authentication (JWT, OAuth)", level: 85 },
    ],
  },
  {
    category: "Database",
    icon: "◎",
    skills: [
      { name: "MongoDB", level: 88 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 82 },
      { name: "Redis", level: 75 },
      { name: "Mongoose / Prisma ORM", level: 80 },
    ],
  },
  {
    category: "DevOps & Cloud",
    icon: "◍",
    skills: [
      { name: "Docker", level: 82 },
      { name: "CI/CD Pipelines", level: 78 },
      { name: "AWS", level: 75 },
      { name: "Vercel", level: 88 },
      { name: "Nginx / Deployment", level: 70 },
    ],
  },
  {
    category: "Tools & Others",
    icon: "◌",
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "Linux / Terminal", level: 80 },
      { name: "Figma", level: 70 },
      { name: "Prompt Engineering", level: 85 },
      { name: "AI Tools (ChatGPT, Copilot)", level: 88 },
    ],
  },
];

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section id="skills" className="relative bg-[#080808] py-32 overflow-hidden">

      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#b9ff66] to-transparent opacity-20" />

      <div
        className={`${playfair.className} absolute -right-10 top-1/2 -translate-y-1/2 text-[20rem] font-bold text-[#0d0d0d] leading-none select-none pointer-events-none`}
      >
        02
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-16">

        <div className={`${dmMono.className} flex items-center gap-3 mb-20`}>
          <span className="text-[#b9ff66] text-xs uppercase tracking-[0.25em]">
            02 — Skills
          </span>
          <span className="flex-1 h-px bg-[#1e1e1e]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* LEFT CATEGORY LIST */}
          <div className="lg:col-span-2 space-y-1">

            <h2 className={`${playfair.className} text-[clamp(2rem,4vw,3.2rem)] font-bold text-white leading-tight mb-10`}>
              Tools of the <em className="not-italic text-[#b9ff66]">trade.</em>
            </h2>

            {skillGroups.map((g, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-full text-left px-5 py-4 border transition-all duration-300 flex items-center gap-4 ${
                  active === i
                    ? "border-[#b9ff66] bg-[#b9ff66]/5 text-white"
                    : "border-[#1a1a1a] text-[#444] hover:border-[#333] hover:text-[#777]"
                }`}
              >
                <span className={`text-lg ${active === i ? "text-[#b9ff66]" : "text-[#2a2a2a]"}`}>
                  {g.icon}
                </span>

                <span className={`${dmMono.className} text-sm uppercase tracking-widest`}>
                  {g.category}
                </span>

                {active === i && (
                  <span className="ml-auto text-[#b9ff66]">→</span>
                )}
              </button>
            ))}
          </div>

          {/* SKILL BARS */}
          <div className="lg:col-span-3 space-y-6 pt-2">

            {skillGroups[active].skills.map((s, i) => (
              <div key={`${active}-${i}`}>

                <div className="flex justify-between items-baseline mb-2">
                  <span className={`${dmMono.className} text-[#aaa] text-sm`}>
                    {s.name}
                  </span>

                  <span className={`${dmMono.className} text-[#b9ff66] text-xs`}>
                    {s.level}%
                  </span>
                </div>

                <div className="h-px bg-[#1a1a1a] relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-[#b9ff66] transition-all duration-700"
                    style={{ width: `${s.level}%` }}
                  />
                </div>

              </div>
            ))}

            <div className={`${dmMono.className} mt-10 flex items-center gap-3 text-white/60 text-xs`}>
              <span className="text-[#b9ff66]">//</span>
              <span>always learning, always building</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}