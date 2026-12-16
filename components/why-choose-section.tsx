"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const cards = [
  {
    title: "Skill Library",
    gif: "/images/homepage/books.gif",
    text: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    from: "-translate-x-24 -rotate-12",
    delay: "0ms",
    float: "wc-float-a",
  },
  {
    title: "Secure Testing",
    gif: "/images/homepage/guard.gif",
    text: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    from: "translate-y-24",
    delay: "200ms",
    float: "wc-float-b",
  },
  {
    title: "Flexible Pricing",
    gif: "/images/homepage/dollar.gif",
    text: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    from: "translate-x-24 rotate-12",
    delay: "400ms",
    float: "wc-float-a",
  },
];

export default function WhyChooseSection() {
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
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="py-16 text-white relative overflow-hidden bg-[#00123a]">
      <style>{`
        @keyframes wcFloatA { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes wcFloatB { 0%,100% { transform: translateY(0); } 50% { transform: translateY(10px); } }
        @keyframes wcSpin { to { transform: rotate(360deg); } }
        .wc-float-a { animation: wcFloatA 5s ease-in-out infinite; }
        .wc-float-b { animation: wcFloatB 5s ease-in-out infinite; }
        .wc-globe { animation: wcSpin 60s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .wc-float-a, .wc-float-b, .wc-globe { animation: none; } }
      `}</style>

      {/* One continuous blue background (no white band) */}
      <img
        src="/images/homepage/why_choose_banner_2.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#00123a]/40" />
      <div className="absolute inset-x-0 bottom-0 flex justify-center opacity-50 pointer-events-none">
        <img
          src="/images/homepage/home_globe.gif"
          alt=""
          aria-hidden="true"
          className="w-full max-w-2xl"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        <div
          ref={ref}
          className="grid md:grid-cols-3 gap-6 mb-12 justify-items-center items-start"
        >
          {cards.map((c) => (
            <div
              key={c.title}
              style={{ transitionDelay: c.delay }}
              className={`w-full max-w-sm transition-all duration-1000 ease-out ${
                visible ? "opacity-100 translate-x-0 translate-y-0 rotate-0" : `opacity-0 ${c.from}`
              }`}
            >
              <div
                className={`bg-white rounded-lg p-6 text-black shadow-xl hover:-translate-y-3 hover:scale-105 hover:shadow-2xl transition-transform duration-300 ${
                  visible ? c.float : ""
                }`}
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                    <img
                      src={c.gif}
                      alt=""
                      className="w-20 h-20 object-cover"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                  {c.title}
                </h3>
                <p className="text-gray-700 text-center text-sm">{c.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4 relative z-20">
          <h3 className="text-2xl font-bold mb-4">Join the Talent Revolution</h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}