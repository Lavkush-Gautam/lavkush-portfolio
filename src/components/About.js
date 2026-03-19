"use client";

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

export default function About() {
  const facts = [
    { label: "Based in", value: "India" },
    { label: "Experience", value: "4+ Months" },
    { label: "Focus", value: "Web & APIs" },
    { label: "Status", value: "Open to Work" },
  ];

  const labelRef = useGsapReveal();
  const headingRef = useGsapReveal({ y: 60, duration: 1 });
  const textRef = useGsapReveal({ delay: 0.1 });
  const cardRef = useGsapReveal({ y: 30 });
  const factsRef = useGsapStagger({ stagger: 0.1 });

  return (
    <section id="about" className="relative bg-[#0e0e0e] py-32 overflow-hidden">
      
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#b9ff66] to-transparent opacity-20" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        <div ref={labelRef} className={`${dmMono.className} flex items-center gap-3 mb-20`}>
          <span className="text-[#b9ff66] text-xs uppercase tracking-[0.25em]">
            01 — About
          </span>
          <span className="flex-1 h-px bg-[#1e1e1e]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* LEFT SIDE */}
          <div>
            <h2
              ref={headingRef}
              className={`${playfair.className} text-[clamp(2.2rem,5vw,4rem)] font-bold text-white leading-tight mb-8`}
            >
              I build things <br />
              <em
                className="not-italic"
                style={{
                  WebkitTextStroke: "1px #b9ff66",
                  color: "transparent",
                }}
              >
                that work
              </em>{" "}
              &amp;<br />things that feel.
            </h2>

            <div
              ref={textRef}
              className={`${dmMono.className} space-y-4 text-white/70 text-sm leading-relaxed`}
            >
              <p>
                I'm Lavkush Gautam — a full-stack developer who obsesses over
                the gap between "functional" and "exceptional." I engineer
                robust backends and pair them with interfaces that actually
                delight people.
              </p>

              <p>
                My approach treats every project as a system design problem and
                a design challenge at the same time. Clean APIs, performant
                frontends, and the invisible craft that makes both feel
                effortless.
              </p>

              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-3 mt-6 group"
              >
                <span className="text-[#b9ff66] text-xs uppercase tracking-widest group-hover:tracking-[0.35em] transition-all duration-300">
                  Download Résumé
                </span>

                <span className="w-8 h-px bg-[#b9ff66] group-hover:w-14 transition-all duration-300" />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-8">

            <div
              ref={cardRef}
              className="relative border border-[#1e1e1e] p-8 group hover:border-[#b9ff66]/30 transition-colors duration-500"
            >
              <div className="absolute top-3 right-3 w-2 h-2 bg-[#b9ff66] rounded-full" />

              <div
                className={`${playfair.className} text-6xl font-bold text-white/50 leading-none select-none`}
              >
                LG
              </div>

              <p
                className={`${dmMono.className} mt-4 text-white/70 text-xs uppercase tracking-widest`}
              >
                Lavkush Gautam — Full Stack Developer
              </p>

              <span className="absolute bottom-0 left-0 w-6 h-px bg-[#b9ff66] group-hover:w-full transition-all duration-700" />
              <span className="absolute bottom-0 left-0 w-px h-6 bg-[#b9ff66] group-hover:h-full transition-all duration-700" />
            </div>

            <div
              ref={factsRef}
              className="grid grid-cols-2 gap-px bg-[#1a1a1a]"
            >
              {facts.map((f, i) => (
                <div
                  key={i}
                  className="bg-[#0e0e0e] p-6 group hover:bg-[#131313] transition-colors"
                >
                  <div
                    className={`${dmMono.className} text-white/70 text-[10px] uppercase tracking-[0.2em] mb-2`}
                  >
                    {f.label}
                  </div>

                  <div
                    className={`${playfair.className} text-white text-lg font-bold group-hover:text-[#b9ff66] transition-colors duration-300`}
                  >
                    {f.value}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}