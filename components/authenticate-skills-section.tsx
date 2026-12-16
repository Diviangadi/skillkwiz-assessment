"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const left = [
  { src: "/images/homepage/skills_1.png", alt: "Professional working at night", offset: "mt-0", float: "float-a" },
  { src: "/images/homepage/skills_2.png", alt: "Professional in tech environment", offset: "mt-14", float: "float-b" },
];
const right = [
  { src: "/images/homepage/skills_3.png", alt: "Professional at workstation", offset: "mt-0", float: "float-b" },
  { src: "/images/homepage/skills_4.png", alt: "Business professional at a desk", offset: "mt-14", float: "float-a" },
];

export default function AuthenticateSkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pics = (items: typeof left, from: "l" | "r") => (
    <div
      className={`flex justify-center gap-3 md:gap-4 transition-all duration-1000 ease-out ${
        visible
          ? "opacity-100 translate-x-0"
          : `opacity-0 ${from === "l" ? "-translate-x-16" : "translate-x-16"}`
      }`}
    >
      {items.map((p) => (
        <div key={p.src} className={`w-1/2 max-w-[230px] ${p.offset}`}>
          <Image
            src={p.src}
            alt={p.alt}
            width={350}
            height={521}
            className={`w-full h-auto drop-shadow-xl hover:scale-105 transition-transform duration-300 ${
              visible ? p.float : ""
            }`}
          />
        </div>
      ))}
    </div>
  );

  return (
    <section className="py-12 bg-white overflow-hidden">
      <style>{`
        @keyframes floatA { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-14px) rotate(1.5deg); } }
        @keyframes floatB { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(14px) rotate(-1.5deg); } }
        .float-a { animation: floatA 5s ease-in-out infinite; }
        .float-b { animation: floatB 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .float-a, .float-b { animation: none; } }
      `}</style>

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-6 grid gap-10 md:grid-cols-[1fr_minmax(0,380px)_1fr] items-center"
      >
        {pics(left, "l")}

        <div
          className={`text-center transition-all duration-1000 delay-300 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl font-bold text-[#00418d] mb-4">
            Authenticate Skills,
            <br />
            Simplify Hiring
          </h2>
          <p className="text-gray-700">
            SkillKwiz ensures professionals are evaluated accurately in their
            chosen fields. Our secure testing centers provide authenticated
            skill assessments, giving you instant access to verified
            reports—eliminating the need for lengthy technical interviews.
          </p>
        </div>

        {pics(right, "r")}
      </div>
    </section>
  );
}