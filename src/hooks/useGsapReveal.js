"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {

      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: options.y ?? 60,
          x: options.x ?? 0,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: options.duration ?? 0.9,
          ease: options.ease ?? "power3.out",
          delay: options.delay ?? 0,
          scrollTrigger: {
            trigger: el,
            start: options.start ?? "top 88%",
            toggleActions: "play none none none",
          },
        }
      );

    });

    return () => ctx.revert();
  }, [options]);

  return ref;
}

export function useGsapStagger(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {

      gsap.fromTo(
        el.children,
        { opacity: 0, y: options.y ?? 40 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration ?? 0.7,
          ease: options.ease ?? "power3.out",
          stagger: options.stagger ?? 0.12,
          scrollTrigger: {
            trigger: el,
            start: options.start ?? "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

    });

    return () => ctx.revert();
  }, [options]);

  return ref;
}