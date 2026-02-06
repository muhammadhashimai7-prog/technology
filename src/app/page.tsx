"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

export default function Page() {
  const [active, setActive] = useState<"home" | "about" | "contact">("home");
  const [copied, setCopied] = useState(false);

  const homeRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);

  const year = useMemo(() => new Date().getFullYear(), []);

  // Smooth scroll helper
  const scrollToSection = (id: "home" | "about" | "contact") => {
    const map = {
      home: homeRef.current,
      about: aboutRef.current,
      contact: contactRef.current,
    };

    const el = map[id];
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Active section observer
  useEffect(() => {
    const sections = [
      { id: "home" as const, el: homeRef.current },
      { id: "about" as const, el: aboutRef.current },
      { id: "contact" as const, el: contactRef.current },
    ].filter((s) => s.el);

    const observer = new IntersectionObserver(
      (entries) => {
        // pick the most visible
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (visible?.target) {
          const found = sections.find((s) => s.el === visible.target);
          if (found) setActive(found.id);
        }
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65],
      }
    );

    sections.forEach((s) => s.el && observer.observe(s.el));
    return () => observer.disconnect();
  }, []);

  // Copy email
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@hashimtech.dev");
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };

  return (
    <main className="min-h-screen bg-[#05060b] text-white overflow-x-hidden">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-cyan-500/20 blur-[90px]" />
        <div className="absolute top-40 -right-40 h-[520px] w-[520px] rounded-full bg-fuchsia-500/20 blur-[90px]" />
        <div className="absolute bottom-0 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] bg-[length:22px_22px] opacity-[0.35]" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/35 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="group flex items-center gap-2"
          >
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-fuchsia-500/20 ring-1 ring-white/10 shadow-[0_0_35px_rgba(34,211,238,0.12)]">
              <span className="text-lg font-black tracking-tight">H</span>
            </span>
            <div className="text-left leading-tight">
              <p className="text-sm font-semibold tracking-wide">
                Hashim<span className="text-cyan-300">Tech</span>
              </p>
              <p className="text-[11px] text-white/55">Modern Technology Studio</p>
            </div>
          </button>

          {/* Links */}
          <nav className="hidden items-center gap-2 md:flex">
            <NavBtn active={active === "home"} onClick={() => scrollToSection("home")}>
              Home
            </NavBtn>
            <NavBtn active={active === "about"} onClick={() => scrollToSection("about")}>
              About
            </NavBtn>
            <NavBtn active={active === "contact"} onClick={() => scrollToSection("contact")}>
              Contact
            </NavBtn>
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <button
              onClick={copyEmail}
              className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/85 transition hover:bg-white/10 md:block"
            >
              {copied ? "Copied ✓" : "Copy Email"}
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="rounded-2xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-black shadow-[0_0_30px_rgba(236,72,153,0.25)] transition hover:scale-[1.03] active:scale-[0.99]"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* Mobile mini nav */}
        <div className="mx-auto flex max-w-6xl gap-2 px-4 pb-3 md:hidden">
          <NavBtn small active={active === "home"} onClick={() => scrollToSection("home")}>
            Home
          </NavBtn>
          <NavBtn small active={active === "about"} onClick={() => scrollToSection("about")}>
            About
          </NavBtn>
          <NavBtn small active={active === "contact"} onClick={() => scrollToSection("contact")}>
            Contact
          </NavBtn>
        </div>
      </header>

      {/* HERO */}
      <section
        ref={(el) => {
          homeRef.current = el;
        }}
        id="home"
        className="relative"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          {/* Left */}
          <div className="animate-[fadeUp_900ms_ease-out_forwards] opacity-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.9)]" />
              Trusted Tech • Fast • Secure • Modern
            </p>

            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
              Build{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300 bg-clip-text text-transparent">
                Future-Ready
              </span>{" "}
              Apps with a Premium Brand Feel.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              HashimTech is a modern technology studio that designs and builds high-quality
              web apps, dashboards, SaaS products and business websites with a premium look,
              smooth animations and fast performance.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection("contact")}
                className="rounded-2xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-6 py-3 font-semibold text-black shadow-[0_0_35px_rgba(34,211,238,0.25)] transition hover:scale-[1.03] active:scale-[0.99]"
              >
                Start a Project
              </button>

              <button
                onClick={() => scrollToSection("about")}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white/85 transition hover:bg-white/10"
              >
                Explore Services
              </button>
            </div>

            {/* Stats */}
            <div className="mt-9 grid grid-cols-3 gap-3 max-w-xl">
              <StatCard title="Fast Delivery" value="7-14 Days" />
              <StatCard title="Quality UI" value="Premium" />
              <StatCard title="Support" value="24/7" />
            </div>
          </div>

          {/* Right: Premium Card */}
          <div className="relative animate-[fadeUp_1200ms_ease-out_forwards] opacity-0">
            <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_0_50px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white/80">Technology Dashboard</p>
                <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70">
                  Live Preview
                </span>
              </div>

              <div className="mt-5 grid gap-3">
                <MiniCard
                  title="AI Solutions"
                  desc="Automation, chatbots & smart systems."
                  tag="Trending"
                />
                <MiniCard
                  title="Web Development"
                  desc="Next.js + TypeScript premium builds."
                  tag="Fast"
                />
                <MiniCard
                  title="UI/UX Branding"
                  desc="Modern design systems & clean layout."
                  tag="Pro"
                />
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
                <p className="text-xs text-white/60">Performance Score</p>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 animate-[shine_2.4s_ease-in-out_infinite]" />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-white/60">
                  <span>UI</span>
                  <span>92%</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div className="text-sm text-white/70">
                  <span className="font-semibold text-white">hello@hashimtech.dev</span>
                  <p className="text-xs text-white/50">We reply within 2 hours</p>
                </div>

                <button
                  onClick={copyEmail}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/10"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>

              {/* floating dots */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-cyan-500/20 blur-2xl" />
              <div className="pointer-events-none absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-fuchsia-500/20 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        ref={(el) => {
          aboutRef.current = el;
        }}
        id="about"
        className="relative"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-cyan-300/90">
                ABOUT OUR STUDIO
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
                We design like a brand.
                <span className="text-white/60"> We build like engineers.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-white/70 leading-relaxed">
                Our focus is simple: premium visuals, smooth animations, clean code, and
                fast performance. We build websites that look expensive and feel modern —
                without unnecessary libraries.
              </p>
            </div>

            <button
              onClick={() => scrollToSection("contact")}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white/85 transition hover:bg-white/10"
            >
              Request a Quote
            </button>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Feature
              title="Modern Stack"
              desc="Next.js, React, TypeScript, Tailwind — scalable and clean."
              icon="⚡"
            />
            <Feature
              title="Premium UI"
              desc="Branded look, glassmorphism, gradients, and smooth micro-interactions."
              icon="✨"
            />
            <Feature
              title="Secure & Fast"
              desc="Optimized layout, accessible components, and performance-first mindset."
              icon="🛡️"
            />
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <BigCard
              title="What we build"
              points={[
                "Business Websites (Premium)",
                "SaaS Landing Pages",
                "Dashboards & Admin Panels",
                "E-commerce Frontend UI",
                "Portfolio + Personal Branding",
              ]}
            />
            <BigCard
              title="Our promise"
              points={[
                "Professional look (no cheap UI)",
                "Smooth animations & scroll",
                "Clean readable code",
                "Mobile-first responsive design",
                "No extra packages required",
              ]}
            />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        ref={(el) => {
          contactRef.current = el;
        }}
        id="contact"
        className="relative"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-2">
            {/* Left */}
            <div className="animate-[fadeUp_900ms_ease-out_forwards] opacity-0">
              <p className="text-xs font-semibold tracking-widest text-fuchsia-300/90">
                CONTACT US
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
                Let’s build something{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">
                  unforgettable.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-white/70 leading-relaxed">
                Share your idea and we’ll respond quickly. You’ll get a clean plan,
                timeline, and a premium UI that looks like a real software company.
              </p>

              <div className="mt-8 grid gap-3">
                <ContactChip label="Email" value="hello@hashimtech.dev" />
                <ContactChip label="WhatsApp" value="+92 300 0000000" />
                <ContactChip label="Location" value="Pakistan • Remote Worldwide" />
              </div>

              <div className="mt-8 rounded-[24px] border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white/85">
                  Tip: Want it even more premium?
                </p>
                <p className="mt-2 text-sm text-white/65 leading-relaxed">
                  I can also add a “Projects” section, a pricing section, and a full
                  tech-services landing page style — still without extra packages.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_0_50px_rgba(0,0,0,0.35)]">
                <p className="text-lg font-bold tracking-tight">Send a Message</p>
                <p className="mt-1 text-sm text-white/60">
                  This form is frontend only (no backend). You can connect API later.
                </p>

                <form
                  className="mt-6 grid gap-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Message sent (demo). Connect backend/API to make it real.");
                  }}
                >
                  <Field label="Full Name" placeholder="Your name" />
                  <Field label="Email" placeholder="your@email.com" type="email" />
                  <Field label="Project Type" placeholder="Website / SaaS / Dashboard" />
                  <Field label="Message" placeholder="Tell us about your idea..." textarea />

                  <button
                    type="submit"
                    className="mt-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-6 py-3 font-semibold text-black shadow-[0_0_35px_rgba(34,211,238,0.18)] transition hover:scale-[1.02] active:scale-[0.99]"
                  >
                    Send Message
                  </button>

                  <p className="text-xs text-white/50">
                    By submitting, you agree this is a demo UI. (No extra packages used.)
                  </p>
                </form>

                {/* Decorative */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-fuchsia-500/15 blur-2xl" />
                <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-cyan-500/15 blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between">
          <div className="text-sm text-white/70">
            <span className="font-semibold text-white">HashimTech</span> © {year}. All
            rights reserved.
            <p className="text-xs text-white/45 mt-1">
              Built with Next.js + Tailwind + TypeScript (No extra packages)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <FooterBtn onClick={() => scrollToSection("home")}>Home</FooterBtn>
            <FooterBtn onClick={() => scrollToSection("about")}>About</FooterBtn>
            <FooterBtn onClick={() => scrollToSection("contact")}>Contact</FooterBtn>
          </div>
        </div>
      </footer>

      {/* Keyframes (No extra libs) */}
      <style jsx global>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0px);
          }
        }
        @keyframes shine {
          0% {
            transform: translateX(-10%);
            filter: brightness(1);
          }
          50% {
            transform: translateX(10%);
            filter: brightness(1.15);
          }
          100% {
            transform: translateX(-10%);
            filter: brightness(1);
          }
        }
      `}</style>
    </main>
  );
}

/* ---------------------- Components ---------------------- */

function NavBtn({
  children,
  active,
  onClick,
  small,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  small?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "rounded-2xl border transition",
        small ? "px-4 py-2 text-sm" : "px-5 py-2 text-sm",
        active
          ? "border-white/15 bg-white/10 text-white shadow-[0_0_25px_rgba(34,211,238,0.12)]"
          : "border-white/10 bg-white/5 text-white/75 hover:bg-white/10",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs text-white/55">{title}</p>
      <p className="mt-1 text-lg font-extrabold tracking-tight">{value}</p>
    </div>
  );
}

function MiniCard({
  title,
  desc,
  tag,
}: {
  title: string;
  desc: string;
  tag: string;
}) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:bg-black/35">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold tracking-tight">{title}</p>
          <p className="mt-1 text-sm text-white/60 leading-relaxed">{desc}</p>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
          {tag}
        </span>
      </div>
    </div>
  );
}

function Feature({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: string;
}) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-white/5 p-6 shadow-[0_0_40px_rgba(0,0,0,0.25)] transition hover:bg-white/10">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-fuchsia-500/20 ring-1 ring-white/10">
          <span className="text-xl">{icon}</span>
        </div>
        <p className="text-lg font-bold tracking-tight">{title}</p>
      </div>
      <p className="mt-3 text-sm text-white/65 leading-relaxed">{desc}</p>
    </div>
  );
}

function BigCard({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-white/5 p-6">
      <p className="text-lg font-bold tracking-tight">{title}</p>
      <ul className="mt-4 grid gap-2">
        {points.map((p, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-white/70">
            <span className="mt-[3px] h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_18px_rgba(34,211,238,0.35)]" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <p className="text-sm text-white/60">{label}</p>
      <p className="text-sm font-semibold text-white/85">{value}</p>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  textarea,
}: {
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-white/80">{label}</span>

      {textarea ? (
        <textarea
          placeholder={placeholder}
          className="min-h-[120px] resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10"
        />
      )}
    </label>
  );
}

function FooterBtn({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition hover:bg-white/10"
    >
      {children}
    </button>
  );
}
