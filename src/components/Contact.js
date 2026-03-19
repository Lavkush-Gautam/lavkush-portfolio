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

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    await new Promise((r) => setTimeout(r, 1500));

    setStatus("sent");
  };

  const links = [
    { label: "GitHub", href: "https://github.com/Lavkush-Gautam", symbol: "↗" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lavkush-gautam-26898a303/", symbol: "↗" },
    { label: "lk883284@gmail.com", href: "mailto:lk883284@gmail.com", symbol: "✉" },
  ];

  const labelRef = useGsapReveal();
  const headingRef = useGsapReveal({ y: 60, duration: 1 });
  const linksRef = useGsapStagger({ stagger: 0.1 });
  const formRef = useGsapReveal({ y: 30, delay: 0.2 });

  return (
    <section id="contact" className="relative bg-[#080808] py-32 overflow-hidden">

      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#b9ff66] to-transparent opacity-20" />

      <div className={`${playfair.className} absolute -left-6 bottom-0 text-[18rem] font-bold text-[#0d0d0d] leading-none select-none pointer-events-none`}>
        04
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-16">

        {/* SECTION LABEL */}
        <div ref={labelRef} className={`${dmMono.className} flex items-center gap-3 mb-20`}>
          <span className="text-[#b9ff66] text-xs uppercase tracking-[0.25em]">
            04 — Contact
          </span>
          <span className="flex-1 h-px bg-[#1e1e1e]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* LEFT SIDE */}
          <div>

            <h2
              ref={headingRef}
              className={`${playfair.className} text-[clamp(2.5rem,5vw,4.5rem)] font-bold text-white leading-tight mb-6`}
            >
              Let's build <br />
              <em
                className="not-italic"
                style={{
                  WebkitTextStroke: "1px #b9ff66",
                  color: "transparent",
                }}
              >
                something
              </em>
              <br /> great.
            </h2>

            <p className={`${dmMono.className} text-white/70 text-sm leading-relaxed mb-12 max-w-sm`}>
              Whether it's a new project, a collaboration, or just a
              conversation — I'm always open to interesting ideas.
            </p>

            <div ref={linksRef} className="space-y-1">
              {links.map((l, i) => (
                <a
                  key={i}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-[#111] py-4 hover:border-[#b9ff66]/30 transition-all duration-300"
                >
                  <span className={`${dmMono.className} text-white/60 text-sm group-hover:text-white transition-colors duration-300`}>
                    {l.label}
                  </span>

                  <span className="text-[#222] group-hover:text-[#b9ff66] transition-all duration-300 group-hover:translate-x-1 inline-block">
                    {l.symbol}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div ref={formRef}>

            {status === "sent" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">

                <div className={`${playfair.className} text-5xl font-bold text-[#b9ff66] mb-4`}>
                  ✓
                </div>

                <h3 className={`${playfair.className} text-white text-2xl font-bold mb-3`}>
                  Message sent!
                </h3>

                <p className={`${dmMono.className} text-[#555] text-sm`}>
                  I'll get back to you within 24 hours.
                </p>

                <button
                  onClick={() => {
                    setStatus("idle");
                    setForm({ name: "", email: "", message: "" });
                  }}
                  className={`${dmMono.className} mt-8 text-[#333] hover:text-[#b9ff66] text-xs uppercase tracking-widest transition-colors`}
                >
                  Send another →
                </button>

              </div>
            ) : (

              <form onSubmit={handleSubmit} className="space-y-6">

                {[
                  { name: "name", label: "Your Name", type: "text", placeholder: "Lavkush Gautam" },
                  { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
                ].map((f) => (
                  <div key={f.name}>

                    <label className={`${dmMono.className} block text-white/70 text-[10px] uppercase tracking-[0.25em] mb-2`}>
                      {f.label}
                    </label>

                    <input
                      type={f.type}
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      required
                      className={`${dmMono.className} w-full bg-transparent border-b border-[#1e1e1e] py-3 text-white text-sm placeholder-[#2a2a2a] focus:outline-none focus:border-[#b9ff66] transition-colors duration-300`}
                    />

                  </div>
                ))}

                <div>

                  <label className={`${dmMono.className} block text-white/70 text-[10px] uppercase tracking-[0.25em] mb-2`}>
                    Message
                  </label>

                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    className={`${dmMono.className} w-full bg-transparent border-b border-[#1e1e1e] py-3 text-white text-sm placeholder-[#2a2a2a] focus:outline-none focus:border-[#b9ff66] transition-colors duration-300 resize-none`}
                  />

                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`${dmMono.className} group relative w-full py-4 border border-[#b9ff66] text-[#b9ff66] text-sm uppercase tracking-widest overflow-hidden transition-all duration-300 hover:text-[#0e0e0e] disabled:opacity-40`}
                >
                  <span className="absolute inset-0 bg-[#b9ff66] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <span className="relative">
                    {status === "sending" ? "Sending..." : "Send Message →"}
                  </span>
                </button>

              </form>
            )}

          </div>

        </div>

        {/* FOOTER */}
        <div className={`${dmMono.className} mt-24 pt-8 border-t border-[#111] flex flex-col md:flex-row justify-between items-center gap-4 text-[#666] text-xs`}>
          <span>© {new Date().getFullYear()} Lavkush Gautam — All rights reserved</span>
          <span>Built with Next.js & Tailwind CSS</span>
        </div>

      </div>
    </section>
  );
}