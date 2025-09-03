import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Search as SearchIcon,
  ArrowRight,
  CheckCircle2,
  ShoppingCart,
  Filter,
  MousePointerClick,
  BarChart3,
  Quote,
} from "lucide-react";

// -------------------- UI PRIMITIVES --------------------
function Button({ variant = "primary", size = "md", className = "", children, ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition active:scale-[.98]";
  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-[15px]",
    lg: "h-12 px-6 text-base",
    compact: "h-8 px-3 text-sm", // smaller size ~20% reduction
  };
  const variants = {
    primary: "bg-black text-white dark:bg-white dark:text-black hover:opacity-90 shadow-sm",
    ghost:
      "bg-transparent text-black/80 dark:text-white/90 hover:bg-black/5 dark:hover:bg-white/10",
    outline:
      "border border-black/10 dark:border-white/15 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10",
    ai: "bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white hover:opacity-90 shadow-sm",
  };
  return (
    <button className={[base, sizes[size], variants[variant], className].join(" ")} {...props}>
      {children}
    </button>
  );
}

function Logo({ className = "h-6" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src="/media/nobi-logo.svg"
        srcSet="/media/nobi-logo.svg 1x, /media/nobi-logo@2x.png 2x"
        alt="Nobi logo"
        className="h-6 w-auto"
      />
    </div>
  );
}

// -------------------- SEARCH BAR (with toggle) --------------------
function DualModeSearchBar({ defaultMode = "ai", size = "regular" }) {
  const [mode, setMode] = useState(defaultMode); // "site" | "ai"
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const ctaLabel = mode === "ai" ? "Ask AI" : "Search";
  const placeholder = mode === "ai" ? "Describe what you want..." : "Search products...";

  // Toggle thumb sizing
  const toggleRef = useRef(null);
  const siteBtnRef = useRef(null);
  const aiBtnRef = useRef(null);
  const [thumb, setThumb] = useState({ left: 0, width: 0 });
  const measureThumb = () => {
    const btn = mode === "ai" ? aiBtnRef.current : siteBtnRef.current;
    if (!btn) return;
    setThumb({ left: btn.offsetLeft, width: btn.offsetWidth });
  };
  useEffect(() => {
    measureThumb();
    const ro = new ResizeObserver(measureThumb);
    if (toggleRef.current) ro.observe(toggleRef.current);
    window.addEventListener("resize", measureThumb);
    const raf = requestAnimationFrame(measureThumb);
    return () => {
      try { ro.disconnect(); } catch {}
      window.removeEventListener("resize", measureThumb);
      cancelAnimationFrame(raf);
    };
  }, [mode]);

  const height = size === "regular" ? "h-14" : "h-11";

  function submit() {
    if (!query.trim()) return;
    setSubmitted({ mode, query });
    setTimeout(() => setSubmitted(null), 2000);
  }

  return (
    <div className="w-full max-w-3xl">
      <div
        className={`flex items-center gap-2 rounded-2xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur px-2 ${height} shadow-sm`}
      >
        {/* Toggle */}
        <div ref={toggleRef} className="relative isolate inline-flex rounded-xl bg-black/5 dark:bg-white/10 overflow-hidden">
          <button
            ref={siteBtnRef}
            className={`relative z-[1] rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-300 ${mode === "site" ? "text-black dark:text-white" : "text-black/60 dark:text-white/60"}`}
            onClick={() => setMode("site")}
          >
            Default
          </button>
          <button
            ref={aiBtnRef}
            className={`relative z-[1] rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-300 ${mode === "ai" ? "text-black dark:text-white" : "text-black/60 dark:text-white/60"}`}
            onClick={() => setMode("ai")}
          >
            AI
          </button>
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className={`absolute inset-y-1 rounded-full shadow-sm ${mode === "ai" ? "bg-gradient-to-r from-fuchsia-500/20 to-pink-500/20" : "bg-black/10 dark:bg-white/20"}`}
            style={{ left: thumb.left, width: thumb.width }}
          />
        </div>

        {/* Input */}
        <div className="flex-1 flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none text-[15px] placeholder:text-black/40 dark:placeholder:text-white/40"
          />
        </div>

        {/* CTA */}
        <Button onClick={submit} variant={mode === "ai" ? "ai" : "primary"} size="compact" className="whitespace-nowrap">
          {mode === "ai" ? <Sparkles className="h-4 w-4" /> : <SearchIcon className="h-4 w-4" />}
          <span className="hidden sm:inline">{ctaLabel}</span>
        </Button>
      </div>

      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-black/90 text-white px-3 py-1 text-xs"
        >
          <span className="inline-flex items-center gap-1">
            {submitted.mode === "ai" ? <Sparkles className="h-4 w-4" /> : <SearchIcon className="h-4 w-4" />} {submitted.mode === "ai" ? "AI" : "Default"}
          </span>
          <span className="opacity-80">•</span>
          <span className={`truncate max-w-[60ch]`}>{submitted.query}</span>
        </motion.div>
      )}
    </div>
  );
}

// -------------------- PREVIEW CARD --------------------
function PreviewCard() {
  return (
    <div className="w-full h-[250px] sm:h-[300px] lg:h-[350px] flex items-center justify-center rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 overflow-hidden relative">
      <video
        src="/media/preview-animation.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-contain"
      >
        Sorry, your browser doesn't support embedded videos.
      </video>
      <div className="pointer-events-none absolute bottom-2 left-2 text-[11px] px-2 py-1 rounded-md bg-black/5 dark:bg-white/10 text-black/60 dark:text-white/60">
        Animation preview
      </div>
    </div>
  );
}

// -------------------- HERO --------------------
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden mb-3">
      <div className="mx-auto max-w-6xl px-6 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left column */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
              Turn product search into a{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">conversation</span>
            </h1>
            <p className="mt-4 text-lg text-black/70 dark:text-white/70 max-w-xl">
              Nobi gets your customers the right products faster with conversational AI.
            </p>
            <div className="mt-8">
              <div className="mt-4 flex items-center gap-4">
                <Button size="lg">Try it on your store <ArrowRight className="h-4 w-4" /></Button>
                <Button size="lg" variant="ghost">See how it works</Button>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-black/60 dark:text-white/60">
                <div className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> 15-minute install</div>
                <div className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Shopify & headless</div>
                <div className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> A/B testing & reporting</div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="relative">
            <div className="mb-4 p-4 rounded-2xl border border-fuchsia-200 bg-gradient-to-r from-fuchsia-50 to-pink-50 shadow-md">
              <DualModeSearchBar size="compact" />
            </div>
            <PreviewCard />
          </div>
        </div>
      </div>
    </section>
  );
}

// -------------------- CONTENT SECTIONS --------------------
function Logos() {
  return (
    <section id="logos" className="py-16 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-sm font-semibold text-fuchsia-600 mb-6">Trusted by modern commerce</p>
        <div className="flex flex-wrap items-center justify-center gap-12 opacity-80">
          {[1, 2, 3, 4, 5].map((i) => (
            <img
              key={i}
              src={`/media/logo-placeholder-${i}.png`}
              alt={`Brand logo ${i}`}
              className="h-8 w-auto grayscale opacity-70 hover:opacity-100 transition"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      title: "AI Mode your Search",
      desc:
        "Let users who want the ChatGPT experience on your site 'Ask AI'. Keep your default keyword search for everyone else.",
      icon: <Sparkles className="h-4 w-4" />,
      media: { src: "/media/feature-ai-mode.png", alt: "AI Mode your Search demo" },
    },
    {
      title: "Simplify Collections Pages",
      desc:
        "Empower your customers to drill down from 100s of SKUs to the perfect fit in seconds, simply by asking.",
      icon: <Filter className="h-4 w-4" />,
      media: { src: "/media/feature-collections.png", alt: "Collections assistant demo" },
    },
    {
      title: "Capture Bouncers",
      desc:
        "Prevent customers from leaving your search result pages by offering them the ability try again with Nobi.",
      icon: <MousePointerClick className="h-4 w-4" />,
      media: { src: "/media/feature-capture.png", alt: "Capture bouncers demo" },
    },
    {
      title: "Analytics Built-In",
      desc:
        "See how Nobi drives revenue impact versus your default experience. Analyze trends in what customers are shopping for and why.",
      icon: <BarChart3 className="h-4 w-4" />,
      media: { src: "/media/feature-analytics.png", alt: "Analytics demo" },
    },
  ];
  const [active, setActive] = useState(0);

  return (
    <section id="features" className="py-20 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold text-fuchsia-600">Features</p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-2">One seamless experience, wherever you want in your store.</h2>
        <p className="mt-3 text-black/70 dark:text-white/70 max-w-3xl">
          Nobi makes it easy to test whether conversational AI is right for your brand.
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: stacked feature bullets */}
          <div className="space-y-4">
            {items.map((f, i) => (
              <button
                key={f.title}
                onClick={() => setActive(i)}
                className={`w-full text-left rounded-2xl border p-5 transition shadow-sm ${
                  i === active
                    ? "border-fuchsia-200 bg-fuchsia-50/70 dark:bg-white/5"
                    : "border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-1 text-fuchsia-600">{f.icon}</span>
                  <div>
                    <div className="font-semibold">{f.title}</div>
                    <p className="mt-1 text-sm text-black/70 dark:text-white/70">{f.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right: large preview panel */}
          <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 shadow-inner min-h-[420px] flex items-center justify-center relative overflow-hidden">
            {items[active]?.media?.src ? (
              <img
                src={items[active].media.src}
                alt={items[active].media.alt}
                className="max-w-full max-h-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : null}
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs px-2 py-1 rounded-full bg-black/5 dark:bg-white/10">
              {items[active].media?.alt || items[active].title}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Results() {
  const rows = [
    { metric: "Product Viewed", defaultVal: "60.9%", nobiVal: "64.1%", impact: "+6.0%" },
    { metric: "Add to Cart", defaultVal: "8.5%", nobiVal: "11.5%", impact: "+35.3%" },
    { metric: "Checkout Completed", defaultVal: "2.4%", nobiVal: "3.1%", impact: "+29.2%" },
    { metric: "Average Order Value", defaultVal: "$231", nobiVal: "$360", impact: "+55.8%" },
  ];

  return (
    <section id="results" className="py-20 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold text-fuchsia-600">Results</p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-2">Conversational shopping works</h2>
        <p className="mt-3 text-black/70 dark:text-white/70 max-w-2xl">
          Nobi has outperformed the default shopping experience in every A/B test we've ever run.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-sm font-semibold text-black/70 dark:text-white/70">
                <th className="py-3 px-4"></th>
                <th className="py-3 px-4 text-center">Default</th>
                <th className="py-3 px-4 text-center">Nobi</th>
                <th className="py-3 px-4 text-center bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">Impact</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.metric}
                  className={i !== rows.length - 1 ? "border-b border-dashed border-black/20 dark:border-white/15" : ""}
                >
                  <td className="py-4 px-4 font-medium text-black/80 dark:text-white/90">{r.metric}</td>
                  <td className="py-4 px-4 text-center text-2xl font-semibold tabular-nums">{r.defaultVal}</td>
                  <td className="py-4 px-4 text-center text-2xl font-semibold tabular-nums">{r.nobiVal}</td>
                  <td className="py-4 px-4 text-center text-2xl font-bold tabular-nums bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">{r.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-black/50 dark:text-white/50">Impact = relative lift vs. Default. A/B frameworks available for on-site validation.</p>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section id="testimonial" className="py-20 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Quote */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 p-8 shadow-sm">
              <Quote className="h-6 w-6 text-fuchsia-600 mb-4" />
              <p className="text-2xl leading-snug font-medium text-black/90 dark:text-white">
                “If you want to learn and be inspired, you should look to implement a tool like Nobi. We've seen great results, where conversion rates have been significantly higher than on our binary search. But the biggest reason a brand should implement a tool like this is that you have the opportunity to apply more information towards optimizing broader campaigns and your broader brand and e-comm goals.”
              </p>
              <div className="mt-6 flex items-center gap-4">
                <img src="/media/avatar-placeholder.png" alt="Customer avatar" className="h-10 w-10 rounded-full object-cover bg-black/10 dark:bg-white/10" />
                <div>
                  <div className="font-semibold">Lourdes Servin</div>
                  <div className="text-sm text-black/60 dark:text-white/60">Senior Dr. Digital & E-Commerce, Lucchese</div>
                </div>
              </div>
            </div>
          </div>
          {/* Logo card */}
          <div className="flex items-center justify-center">
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 p-6">
              <img src="/media/logo-placeholder-1.png" alt="Brand logo" className="h-10 w-auto grayscale opacity-70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { h: "Install the code", p: "Paste two snippets of code into your site. Nobi reads your catalog and adopts your branding." },
    { h: "Ramp up traffic", p: "Pick pages to enable and control what percent of traffic sees Nobi." },
    { h: "Measure the lift", p: "Track conversion, AOV and qualitative insights in a simple dashboard." },
  ];
  return (
    <section id="how" className="py-20 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-semibold mb-8">How it works</h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 list-decimal list-inside">
          {steps.map((s) => (
            <li
              key={s.h}
              className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 p-6"
            >
              <div className="font-medium">{s.h}</div>
              <p className="mt-2 text-sm text-black/70 dark:text-white/70">{s.p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    { name: "Starter", price: "$0", blurb: "Kick the tires", points: ["Up to 500 queries/mo", "Default + AI search bar", "Email support"], cta: "Get started" },
    { name: "Growth", price: "$499", blurb: "Best for DTC brands", points: ["5k queries/mo", "Collections assistant", "Analytics Dashboard"], cta: "Start trial" },
    { name: "Enterprise", price: "Custom", blurb: "Scale & SSO", points: ["Unlimited queries", "Priority SLAs", "Custom models"], cta: "Talk to sales" },
  ];
  return (
    <section id="pricing" className="py-20 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-semibold mb-8">Simple plans that scale with you</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {tiers.map((t) => (
            <div key={t.name} className="flex flex-col rounded-3xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 p-6">
              <div className="text-sm font-semibold tracking-wide text-indigo-600">{t.name}</div>
              <div className="mt-2 text-3xl font-semibold">{t.price}<span className="text-base font-normal opacity-70">/mo</span></div>
              <div className="text-sm opacity-80 mt-1">{t.blurb}</div>
              <div className="mt-4 flex-1 text-sm space-y-2">
                {t.points.map((p) => (
                  <div key={p} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/> {p}</div>
                ))}
              </div>
              <Button className="mt-6 w-full">{t.cta}</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const qas = [
    { q: "Does Nobi replace my current search?", a: "No. Nobi layers on top so you can keep your existing keyword engine and optionally enable AI." },
    { q: "How long does install take?", a: "Typically ~15 minutes for Shopify themes. Headless installs depend on your stack." },
    { q: "Can we A/B test it?", a: "Yes. The snippet includes an A/B framework to measure impact." },
  ];
  return (
    <section id="faq" className="py-20 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-semibold mb-8">You're not the first to ask</h2>
        <div className="space-y-4">
          {qas.map((f) => (
            <details key={f.q} className="rounded-2xl border border-black/10 dark:border-white/10 p-5 bg-white/70 dark:bg-white/5">
              <summary className="cursor-pointer font-medium list-none">{f.q}</summary>
              <p className="mt-2 text-sm text-black/70 dark:text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 py-12">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Logo />
        <div className="text-sm text-black/60 dark:text-white/60">© {new Date().getFullYear()} Nobi — Conversational commerce</div>
        <div className="flex items-center gap-4 text-sm">
          <a href="#features" className="hover:opacity-80">Features</a>
          <a href="#pricing" className="hover:opacity-80">Pricing</a>
          <a href="#faq" className="hover:opacity-80">FAQ</a>
        </div>
      </div>
    </footer>
  );
}

// -------------------- PAGE --------------------
export default function NobiLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 dark:from-[#0a0a0a] dark:to-black text-black dark:text-white">
      <header className="sticky top-0 z-40 border-b border-black/10 dark:border-white/10 backdrop-blur bg-white/70 dark:bg-black/40">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3"><Logo /></a>
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost"><ShoppingCart className="h-4 w-4" /> Install Nobi</Button>
          </div>
        </div>
      </header>

      <Hero />
      <Logos />
      <Features />
      <Results />
      <Testimonial />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}

// -------------------- SIMPLE SEARCH BAR (no toggle) for Figma exports --------------------
export function SimpleSearchBar({ placeholder = "Describe what you want...", mode = "ai" }) {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState(null);
  const ctaLabel = mode === "ai" ? "Ask AI" : "Search";
  function submit() {
    if (!query.trim()) return;
    setSubmitted({ mode, query });
    setTimeout(() => setSubmitted(null), 2000);
  }
  return (
    <div className="w-full max-w-2xl">
      <div className="flex items-center gap-2 rounded-2xl border border-fuchsia-200 bg-gradient-to-r from-fuchsia-50 to-pink-50 px-2 h-14 shadow-sm">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-[15px] placeholder:text-black/40"
        />
        <Button onClick={submit} variant={mode === "ai" ? "ai" : "primary"} size="compact" className="whitespace-nowrap">
          {mode === "ai" ? <Sparkles className="h-4 w-4" /> : <SearchIcon className="h-4 w-4" />}
          <span className="hidden sm:inline">{ctaLabel}</span>
        </Button>
      </div>
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-black/90 text-white px-3 py-1 text-xs"
        >
          <span className="inline-flex items-center gap-1">
            {submitted.mode === "ai" ? <Sparkles className="h-4 w-4" /> : <SearchIcon className="h-4 w-4" />} {submitted.mode === "ai" ? "AI" : "Default"}
          </span>
          <span className="opacity-80">•</span>
          <span className="truncate max-w-[60ch]">{submitted.query}</span>
        </motion.div>
      )}
    </div>
  );
}

// -------------------- TESTS --------------------
export function runSmokeTests() {
  try {
    // Avoid JSX directly in some build contexts; use React.createElement
    const s = React.createElement(SimpleSearchBar, null);
    if (!s || typeof s !== "object") throw new Error("SimpleSearchBar vnode");
    const page = React.createElement(NobiLanding, null);
    if (!page || typeof page !== "object") throw new Error("NobiLanding vnode");
    console.log("Smoke tests passed: vnode creation.");
  } catch (e) {
    console.error("Smoke tests failed", e);
  }
}

export function runMoreTests() {
  try {
    const components = [
      React.createElement(Features, null),
      React.createElement(Results, null),
      React.createElement(Testimonial, null),
      React.createElement(HowItWorks, null),
      React.createElement(Pricing, null),
      React.createElement(FAQ, null),
      React.createElement(Footer, null),
    ];
    components.forEach((el, i) => {
      if (!el || typeof el !== "object") throw new Error(`component vnode ${i}`);
    });
    console.log("More tests passed: component vnodes created.");
  } catch (e) {
    console.error("More tests failed", e);
  }
}
