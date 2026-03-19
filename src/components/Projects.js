"use client";

import { useState } from "react";
import { useGsapReveal, useGsapStagger } from "@/hooks/useGsapReveal";
import { Playfair_Display, DM_Mono } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const projects = [
  {
    index: "01",
    title: "Grocery Delivery Application",
    subtitle: "Full Stack E-commerce System",
    desc: "A grocery delivery web application with role-based dashboards for customers and administrators. Features include product catalog, shopping cart, order management, and secure authentication using JWT and httpOnly cookies.",
    tags: ["Node.js", "MongoDB", "JWT", "REST API","razorpay","email"],
    href: "https://grocery-lya9.onrender.com",
  },
  {
    index: "02",
    title: "Event Management System",
    subtitle: "QR-based Event Entry Platform",
    desc: "An event management platform with QR-based event entry and verification. Includes email verification, secure authentication, and an admin dashboard to manage events and users.",
    tags: ["Laravel", "PHP", "MySQL", "Reactjs","razorpay","email","qr code"],
    href: "https://event-management-m185.onrender.com/",
  },
  {
    index: "03",
    title: "Moon Institute Application",
    subtitle: "Institute Management Web App",
    desc: "A responsive institute management system with admin and user modules. Implements secure login, registration, role-based access control, and optimized MySQL database queries.",
    tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS","email","razorpay"],
    href: "https://themooninstitute.in/",
  },
  {
    index: "04",
    title: "Authentication System",
    subtitle: "Secure Backend Authentication",
    desc: "A backend-focused authentication system implementing JWT-based authentication, role-based access control, and secure API architecture for scalable web applications.",
    tags: ["Node.js", "Express.js", "JWT", "MongoDB"],
    href: "#",
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  const labelRef = useGsapReveal();
  const headingRef = useGsapReveal({ x: -40, y: 0, duration: 1 });
  const listRef = useGsapStagger({ y: 30, stagger: 0.15 });

  return (
    <section id="projects" className="relative bg-[#0e0e0e] py-32 overflow-hidden">

      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#b9ff66] to-transparent opacity-20" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Section Label */}
        <div ref={labelRef} className={`${dmMono.className} flex items-center gap-3 mb-20`}>
          <span className="text-[#b9ff66] text-xs uppercase tracking-[0.25em]">
            03 — Projects
          </span>
          <span className="flex-1 h-px bg-[#1e1e1e]" />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start gap-16">

          {/* Left Heading */}
          <div ref={headingRef} className="lg:w-72 lg:sticky lg:top-32 shrink-0">
            <h2 className={`${playfair.className} text-[clamp(2rem,4vw,3.2rem)] font-bold text-white leading-tight`}>
              Selected <br />
              <em
                className="not-italic"
                style={{
                  WebkitTextStroke: "1px #b9ff66",
                  color: "transparent",
                }}
              >
                works.
              </em>
            </h2>

            <p className={`${dmMono.className} mt-6 text-white/70 text-sm leading-relaxed`}>
              A curated set of projects spanning frontend, backend, and full-system builds.
            </p>
          </div>

          {/* Project List */}
          <div ref={listRef} className="flex-1 divide-y divide-[#1a1a1a]">

            {projects.map((p, i) => (
              <a
                key={i}
                href={p.href}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group flex flex-col md:flex-row md:items-center gap-6 py-8 transition-all duration-300"
              >

                <span className={`${dmMono.className} text-[#222] text-xs shrink-0 group-hover:text-[#b9ff66] transition-colors duration-300`}>
                  {p.index}
                </span>

                <div className="flex-1 min-w-0">

                  <div className="flex items-baseline gap-4 flex-wrap">
                    <h3 className={`${playfair.className} text-white text-xl font-bold group-hover:text-[#b9ff66] transition-colors duration-300`}>
                      {p.title}
                    </h3>

                    <span className={`${dmMono.className} text-white/80 text-xs uppercase tracking-widest`}>
                      {p.subtitle}
                    </span>
                  </div>

                  <p className={`${dmMono.className} mt-2 text-white/70 text-sm leading-relaxed max-w-lg`}>
                    {p.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {p.tags.map((t, j) => (
                      <span
                        key={j}
                        className={`${dmMono.className} px-2 py-1 border border-[#1e1e1e] text-white/80 text-[10px] uppercase tracking-wider group-hover:border-[#b9ff66]/20 transition-colors duration-300`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                </div>

                <div className="shrink-0 w-10 h-10 border border-[#1e1e1e] flex items-center justify-center text-[#797878] group-hover:border-[#b9ff66] group-hover:text-[#b9ff66] group-hover:translate-x-1 transition-all duration-300">
                  →
                </div>

              </a>
            ))}

          </div>
        </div>

        {/* GitHub Link */}
        <div className="mt-20 flex justify-end">
          <a
            href="https://github.com/Lavkush-Gautam?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className={`${dmMono.className} group flex items-center gap-3 text-white/60 hover:text-[#b9ff66] transition-colors duration-300 text-xs`}
          >
            <span className="uppercase tracking-widest">
              All projects on GitHub
            </span>

            <span className="w-6 h-px bg-current group-hover:w-12 transition-all duration-300" />
          </a>
        </div>

      </div>
    </section>
  );
}