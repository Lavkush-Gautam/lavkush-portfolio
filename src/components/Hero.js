"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const canvasRef = useRef(null);
  const badgeRef = useRef(null);
  const nameRef = useRef(null);
  const subRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animId;
    const particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.5 + 0.3,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        o: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(185,255,102,${p.o})`;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
        .fromTo(
          nameRef.current.querySelectorAll("h1"),
          { opacity: 0, y: 70 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.15 },
          "-=0.4"
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          scrollRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.3"
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-screen bg-[#0e0e0e] flex items-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(185,255,102,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(185,255,102,0.03) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div
        className="absolute top-0 right-0 w-105 h-105 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(185,255,102,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16 pt-28 pb-20">

        <div ref={badgeRef} className="flex items-center gap-3 mb-10 opacity-0">
          <span className="block w-8 h-px bg-[#b9ff66]" />
          <span className="text-[#b9ff66] uppercase tracking-[0.25em] text-xs">
            Full Stack Developer
          </span>
        </div>

        <div ref={nameRef}>
          <div className="overflow-hidden mb-2">
            <h1 className="opacity-0 text-[clamp(3.5rem,10vw,8rem)] font-bold leading-[0.92] text-white">
              Lavkush
            </h1>
          </div>
          <div className="overflow-hidden mb-8">
            <h1
              className="opacity-0 text-[clamp(3.5rem,10vw,8rem)] font-bold leading-[0.92]"
              style={{
                WebkitTextStroke: "1px #b9ff66",
                color: "transparent",
              }}
            >
              Gautam
            </h1>
          </div>
        </div>

        <div
          ref={subRef}
          className="opacity-0 flex flex-col md:flex-row md:items-end gap-8 md:gap-16"
        >
          <p className="text-white/80 text-base leading-relaxed max-w-xs">
            I craft full-stack experiences at the intersection of engineering
            precision and creative expression.
          </p>

          <div className="flex gap-6 items-center">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-[#b9ff66] text-[#0e0e0e] px-7 py-3 font-bold text-sm uppercase tracking-widest hover:bg-white transition-colors duration-300"
            >
              View Work
              <span className="group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
            </a>

            <a
              href="#contact"
              className="text-white/70 hover:text-[#b9ff66] transition-colors text-sm uppercase tracking-widest"
            >
              Contact
            </a>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="opacity-0 absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[#544] text-[10px] uppercase tracking-[0.3em]">
            scroll
          </span>
          <div className="w-px h-10 bg-linear-to-b from-[#b9ff66] to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}