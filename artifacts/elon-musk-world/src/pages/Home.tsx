import { useState, useEffect } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { SiWhatsapp, SiTesla, SiSpacex, SiX } from "react-icons/si";
import {
  Star, CheckCircle, Zap, Globe, Rocket, Brain, Award,
  MessageCircle, ChevronDown, Shield, TrendingUp, Gift,
} from "lucide-react";

import elonThumbsUp from "@assets/IMG_3448_1778042538508.jpeg";
import elonIllustration from "@assets/IMG_0724_1778042538509.jpeg";
import teslaLogo from "@assets/IMG_0464_1778042538509.jpeg";
import cybertruckStarship from "@assets/IMG_2630_1778042538509.jpeg";
import teslaOptimus from "@assets/IMG_0630_1778042538509.jpeg";
import dogelogo from "@assets/IMG_9446_1778042538509.jpeg";
import elonTrumpOval from "@assets/IMG_9456_1778042538509.jpeg";
import magaBanner from "@assets/IMG_9438_1778042538509.jpeg";

const WHATSAPP = "https://wa.me/14709212566";

const investmentData = [
  { year: "2019", price: 23 },
  { year: "2020", price: 70 },
  { year: "2021", price: 390 },
  { year: "2022", price: 123 },
  { year: "2023", price: 248 },
  { year: "2024", price: 403 },
  { year: "2025", price: 350 },
  { year: "2026", price: 412 },
];

/* ─── Tesla car data ─── */
const teslaModels = [
  { name: "Model 3", year: "2026", type: "New", price: "$38,990", monthly: "$2,000/mo", color: "#dc2626", desc: "The world's best-selling electric sedan. 358 miles of range. 0–60 mph in 3.1 seconds. Available in Standard Range, Long Range, and Performance variants." },
  { name: "Model Y", year: "2026", type: "New", price: "$43,990", monthly: "$2,200/mo", color: "#b91c1c", desc: "America's favourite electric SUV. 330 miles of range. Seats up to seven passengers. Panoramic glass roof and a minimalist, spacious interior." },
  { name: "Model S", year: "2026", type: "New", price: "$74,990", monthly: "$3,100/mo", color: "#991b1b", desc: "Tesla's flagship luxury sedan. 405 miles of range. 0–60 mph in just 2.1 seconds. Plaid powertrain with three motors delivers 1,020 horsepower." },
  { name: "Model X", year: "2026", type: "New", price: "$79,990", monthly: "$3,300/mo", color: "#7f1d1d", desc: "The ultimate electric SUV with iconic Falcon Wing doors. 351 miles of range. Seats up to seven. Autopilot and Full Self-Driving capability included." },
  { name: "Cybertruck", year: "2026", type: "New", price: "$49,990", monthly: "$2,500/mo", color: "#6b7280", desc: "The truck of the future. Bulletproof stainless steel exoskeleton. Over 500 miles of range. 0–60 mph in 2.6 seconds. Towing capacity of 11,000 lbs." },
  { name: "Roadster", year: "2026", type: "New", price: "$200,000", monthly: "$7,500/mo", color: "#f43f5e", desc: "The fastest production car ever made. 0–60 mph in 1.9 seconds. 620 miles of range. Top speed exceeding 250 mph. The pinnacle of Elon Musk's vision." },
  { name: "Model 3 (Pre-Owned)", year: "2022", type: "Pre-Owned", price: "$24,990", monthly: "$2,000/mo", color: "#dc2626", desc: "Tesla certified pre-owned Model 3. Full factory warranty applied. Autopilot included. Thoroughly inspected and reconditioned to Tesla's highest standards." },
  { name: "Model Y (Pre-Owned)", year: "2023", type: "Pre-Owned", price: "$32,990", monthly: "$2,100/mo", color: "#b91c1c", desc: "Low-mileage certified pre-owned Model Y. Panoramic roof, full Autopilot, and a comprehensive inspection report provided with every vehicle." },
  { name: "Model S (Pre-Owned)", year: "2022", type: "Pre-Owned", price: "$52,990", monthly: "$2,600/mo", color: "#991b1b", desc: "Long Range AWD certified pre-owned. Premium cream leather interior. Full Self-Driving capable. Every comfort of a new vehicle at a fraction of the price." },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

function WhatsAppButton({ label = "Chat with Us on WhatsApp — Instant Reply" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="whatsapp-cta"
        className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-4 rounded-full text-base transition-all shadow-xl"
        style={{ boxShadow: "0 0 30px rgba(34,197,94,0.4)" }}
      >
        <SiWhatsapp className="text-2xl" />
        {label}
      </a>
      <div className="flex items-center gap-1.5 text-green-400 text-xs font-semibold">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        Typically replies immediately · Available 24/7
      </div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div
      className="w-full h-px my-2"
      style={{ background: "linear-gradient(90deg,transparent,rgba(255,80,80,0.4),transparent)" }}
    />
  );
}

/* ── Live Dashboard Bar ── */
function LiveDashboard() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const nyTime = time.toLocaleTimeString("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  const nyDate = time.toLocaleDateString("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-6 py-2 text-xs font-mono"
      style={{ background: "rgba(8,4,4,0.97)", borderBottom: "1px solid rgba(220,38,38,0.25)" }}
    >
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5">
          <span
            className="w-2.5 h-2.5 rounded-full bg-green-400"
            style={{ boxShadow: "0 0 10px rgba(74,222,128,1)", animation: "pulse 1s ease-in-out infinite" }}
          />
          <span className="text-green-400 font-black tracking-widest">LIVE</span>
        </span>
        <span className="text-red-900">|</span>
        <span className="text-red-400 font-bold hidden sm:block">ELON MUSK'S WORLD — OFFICIAL PORTAL 2026</span>
      </div>
      <div className="hidden md:flex items-center gap-5 text-gray-400">
        <span>TSLA <span className="text-green-400 font-bold">$412.30 ▲</span></span>
        <span>SPACEX <span className="text-green-400 font-bold">PRIVATE ▲</span></span>
        <span className="text-gray-500">|</span>
        <span className="text-yellow-400 font-bold">{nyDate}</span>
        <span className="text-white font-black">{nyTime} <span className="text-gray-500 text-xs">ET</span></span>
      </div>
      <div className="flex md:hidden text-white font-bold text-xs">{nyTime} ET</div>
    </div>
  );
}

/* ── Nav Bar ── */
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className="fixed top-8 left-0 right-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(8,4,4,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(220,38,38,0.2)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <span className="font-black text-white text-lg md:text-xl tracking-widest" style={{ fontFamily: "Orbitron, sans-serif" }}>
          ELON<span className="text-red-500">'S</span> WORLD
        </span>
        <div className="hidden lg:flex gap-5 text-sm text-gray-300">
          {["About", "Invest", "Tesla", "Membership", "SpaceX", "Contact"].map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-red-400 transition-colors font-medium">{n}</a>
          ))}
        </div>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-white px-4 py-2 rounded-full text-sm font-black transition-all"
          style={{ background: "#16a34a", boxShadow: "0 0 14px rgba(34,197,94,0.5)" }}
        >
          <SiWhatsapp /> WhatsApp 24/7
        </a>
      </div>
    </nav>
  );
}

/* ══════════════════════════════════════════════════════════════
   HOME PAGE
══════════════════════════════════════════════════════════════ */
function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-28 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-xl transition-all hover:scale-110"
      style={{ background: "rgba(220,38,38,0.85)", boxShadow: "0 0 20px rgba(220,38,38,0.5)", backdropFilter: "blur(8px)", border: "1px solid rgba(220,38,38,0.4)" }}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen text-white overflow-x-hidden" style={{ background: "#060208", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        @keyframes twinkle { 0%,100%{opacity:0.1;transform:scale(0.8)} 50%{opacity:1;transform:scale(1.4)} }
        @keyframes floatCard { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes aurora {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes slideUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.7;transform:scale(1.2)} }
        @keyframes ripple { 0%{transform:scale(0.8);opacity:1} 100%{transform:scale(2.5);opacity:0} }
        @keyframes fireGlow {
          0%,100% { box-shadow: 0 0 30px rgba(220,38,38,0.4), 0 0 60px rgba(180,20,20,0.2); }
          50%      { box-shadow: 0 0 60px rgba(255,80,20,0.7), 0 0 120px rgba(220,38,38,0.3); }
        }
        .aurora-bg {
          background: linear-gradient(135deg, #1a0010, #200010, #0a0020, #180010, #200818);
          background-size: 400% 400%;
          animation: aurora 12s ease infinite;
        }
        .hero-particles { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
        .section-fade-in { animation: slideUp 0.8s ease-out forwards; }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(220,38,38,0.2); }
      `}</style>

      <LiveDashboard />
      <NavBar />

      {/* ══ HERO ══ */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 overflow-hidden aurora-bg"
      >
        <div className="hero-particles">
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                background: Math.random() > 0.6
                  ? `rgba(${200 + Math.random() * 55},${Math.random() * 40},${Math.random() * 20},0.8)`
                  : "rgba(255,255,255,0.25)",
                animation: `twinkle ${Math.random() * 4 + 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
          {/* Radial red glow blobs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #cc0000, transparent)", animation: "aurora 8s ease infinite" }} />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
            style={{ background: "radial-gradient(circle, #ff4400, transparent)", animation: "aurora 12s ease infinite reverse" }} />
          <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #990022, transparent)", animation: "aurora 10s ease infinite 3s" }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto section-fade-in">
          <div className="inline-flex items-center gap-2 border border-red-500/40 bg-red-900/20 rounded-full px-5 py-2 text-red-300 text-sm font-semibold tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
            THE WORLD'S PREMIER ELON MUSK PORTAL · EST. 2002
          </div>

          <h1
            className="text-6xl md:text-9xl font-black leading-none mb-6 tracking-tight"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            <span className="block text-white">ELON MUSK'S</span>
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #ff2200 0%, #ff6600 40%, #ff2200 80%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "aurora 4s ease infinite",
              }}
            >
              WORLD
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 font-light mb-4 max-w-3xl mx-auto leading-relaxed">
            One man. One vision. Infinite possibilities. Welcome to the epicentre of human progress —
            where electric vehicles, space exploration, artificial intelligence, and government reform
            all converge under one extraordinary mind.
          </p>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Tesla · SpaceX · X Corp · Neuralink · xAI · DOGE · Starlink · The Boring Company
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="#tesla"
              className="font-black px-10 py-4 rounded-full text-lg text-white transition-all"
              style={{ background: "#dc2626", animation: "fireGlow 2.5s ease-in-out infinite" }}
            >
              Order Your Tesla
            </a>
            <a
              href="#membership"
              className="border-2 border-red-500/60 hover:border-red-400 text-red-300 hover:text-white font-black px-10 py-4 rounded-full text-lg transition-all"
            >
              Get Membership Card
            </a>
          </div>
          <WhatsAppButton label="Message Us Now — We Reply Instantly" />
        </div>

        <div className="absolute bottom-8 text-red-500 animate-bounce">
          <ChevronDown className="w-8 h-8" />
        </div>
      </section>

      <SectionDivider />

      {/* ══ INTRO ══ */}
      <section className="py-20 px-4 max-w-5xl mx-auto text-center">
        <div className="text-red-400 font-bold tracking-widest text-sm mb-4">THE VISION THAT CHANGED THE WORLD</div>
        <h2 className="text-4xl md:text-5xl font-black mb-10" style={{ fontFamily: "Orbitron, sans-serif" }}>
          WHY ELON MUSK'S <span className="text-red-400">WORLD MATTERS</span>
        </h2>
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed text-left">
          <p>
            In an era when most people dream small, Elon Musk dreams of making humanity multiplanetary.
            He is not simply a billionaire building products — he is an architect of entire civilisations,
            a man who decided that the trajectory of the human race needed to change, and then went out
            and changed it. What you are about to explore is not a story about wealth. It is a story
            about relentless ambition, breathtaking courage, and an unwavering belief that the
            impossible is merely a challenge waiting to be solved.
          </p>
          <p>
            Across eight transformative companies — Tesla, SpaceX, X Corp, Neuralink, xAI, Starlink,
            The Boring Company, and DOGE — Elon Musk is simultaneously reinventing transport, clean energy,
            space travel, communications, artificial intelligence, brain science, infrastructure, and the
            machinery of government. No single individual in recorded history has built so much across
            so many industries simultaneously. Millions of people around the world have already
            transformed their lives by following Elon Musk's vision — whether by investing in Tesla,
            ordering a vehicle on a flexible monthly plan, or joining the Elon Musk's World membership
            programme. The only question is whether you will be part of it.
          </p>
        </div>
        <div className="mt-12">
          <img
            src={elonIllustration}
            alt="Elon Musk and his companies illustrated"
            className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl"
            style={{ boxShadow: "0 0 60px rgba(220,38,38,0.25)" }}
          />
        </div>
      </section>

      <SectionDivider />

      {/* ══ ABOUT ELON MUSK ══ */}
      <section id="about" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(120,0,0,0.25) 0%, transparent 60%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-red-400 font-bold tracking-widest text-sm mb-3">THE MAN BEHIND THE MACHINES</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON <span className="text-red-400">REEVE MUSK</span>
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Born on the 28th of June, 1971, in Pretoria, South Africa, Elon Reeve Musk grew up
                with an insatiable hunger for knowledge and a restlessness that no conventional school
                or small-town environment could ever satisfy. As a child, he taught himself computer
                programming and sold his first software at the age of twelve. He spent his teenage years
                consuming books at an astonishing rate — physics, philosophy, engineering, and science
                fiction — absorbing disciplines that most adults would spend a lifetime studying.
              </p>
              <p>
                He moved to Canada as a young man and then to the United States — the country that
                would become the canvas upon which he would paint the most extraordinary career in
                modern history. Co-founding Zip2 and selling it for $307 million, then launching
                X.com which became PayPal and was acquired for $1.5 billion — Musk walked away
                with $180 million. Most people would have stopped there. Elon Musk invested everything
                into rockets and electric cars, companies that were widely predicted to fail within months.
              </p>
              <p>
                In 2026, Elon Musk stands as the wealthiest individual in human history, with a net
                worth exceeding $400 billion. He has been named TIME Person of the Year, featured on
                every major financial magazine on earth, and is regarded by hundreds of millions not
                merely as a businessman, but as a force of nature. Through sheer willpower and
                intellectual brilliance, he has proven that the future is not something that happens
                to you. It is something you build.
              </p>
            </div>
            <div>
              <img
                src={elonThumbsUp}
                alt="Elon Musk — visionary entrepreneur and innovator"
                className="w-full rounded-2xl shadow-2xl"
                style={{ boxShadow: "0 0 60px rgba(220,38,38,0.3)" }}
              />
              <div className="grid grid-cols-3 gap-4 mt-6">
                {[
                  { val: "$400B+", label: "Net Worth 2026" },
                  { val: "8", label: "Active Companies" },
                  { val: "300M+", label: "Lives Impacted" },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl p-4 text-center" style={{ background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.25)" }}>
                    <div className="text-2xl font-black text-red-400">{s.val}</div>
                    <div className="text-gray-500 text-xs mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ ELON + TRUMP ══ */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-red-400 font-bold tracking-widest text-sm mb-3">POWER ALLIANCE</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON MUSK <span className="text-red-400">&amp;</span> DONALD TRUMP
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>
                The partnership between Elon Musk and President Donald Trump represents one of the
                most consequential political and industrial alliances in modern American history.
                When President Trump returned to the White House in January 2025, he immediately
                called upon Elon Musk to help modernise and reform the federal government — the
                one man he trusted most to bring private-sector efficiency to Washington.
              </p>
              <p>
                Appointed as the head of the Department of Government Efficiency — known worldwide
                as DOGE — Musk brought the same relentless energy and zero-tolerance for waste
                that has defined every one of his companies. Within months, the DOGE initiative
                had identified and eliminated hundreds of billions of dollars in unnecessary federal
                spending, overhauled outdated government technology, and fundamentally changed how
                Washington operates. It was the most aggressive government reform in US history.
              </p>
              <p>
                President Trump has consistently called Musk "the greatest mind of his generation,"
                while Musk has spoken passionately about restoring America's competitive edge on
                the world stage. Together, they represent a new era — bold, unapologetic,
                results-driven, and absolutely committed to making America, and the entire world,
                a better place for every single person.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <img
                src={elonTrumpOval}
                alt="Elon Musk and President Donald Trump in the Oval Office"
                className="w-full rounded-2xl shadow-2xl"
                style={{ boxShadow: "0 0 50px rgba(220,38,38,0.2)" }}
              />
              <img src={magaBanner} alt="Make America Great Again" className="w-full rounded-xl shadow-xl" />
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton label="Learn More — Contact Our Team on WhatsApp" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ INVESTMENT CHART ══ */}
      <section id="invest" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,20,80,0.4) 0%, transparent 60%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-blue-400 font-bold tracking-widest text-sm mb-3">FINANCIAL GROWTH</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              TESLA <span className="text-blue-400">INVESTMENT CHART</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
              Those who invested in Elon Musk's vision early have seen extraordinary, life-changing returns.
              The chart below tells the story of the greatest stock growth in modern automotive history —
              a journey from a small startup to a trillion-dollar empire that reshaped the world.
            </p>
          </div>
          <div className="rounded-2xl p-6 md:p-10" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <ResponsiveContainer width="100%" height={420}>
              <AreaChart data={investmentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(205,100%,50%)" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="hsl(205,100%,50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="year" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 13 }} />
                <YAxis stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 13 }} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={{ background: "#0f0a1a", border: "1px solid rgba(59,130,246,0.4)", borderRadius: "12px" }}
                  labelStyle={{ color: "#fff", fontWeight: "bold" }}
                  formatter={(v: number) => [`$${v} per share`, "TSLA Price"]}
                />
                <Area type="monotone" dataKey="price" stroke="hsl(205,100%,55%)" strokeWidth={3} fill="url(#blueGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { val: "~1,690%", label: "TSLA Return 2019–2026" },
              { val: "$1.3T+", label: "Tesla Market Cap 2026" },
              { val: "3M+", label: "Global Shareholders" },
              { val: "#1", label: "EV Manufacturer Worldwide" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl p-5 text-center" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}>
                <div className="text-2xl font-black text-blue-400">{s.val}</div>
                <div className="text-gray-400 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton label="Get Investment Guidance — WhatsApp Us Now" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ GIVEAWAY & INVESTMENT HIGHLIGHT ══ */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-yellow-400 font-bold tracking-widest text-sm mb-3">EXCLUSIVE OPPORTUNITIES</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON MUSK'S <span className="text-yellow-400">GIVEAWAYS &amp; INVESTMENT</span>
            </h2>
          </div>

          <div
            className="rounded-3xl p-8 md:p-12 mb-10 text-center"
            style={{
              background: "linear-gradient(135deg, rgba(180,120,0,0.15), rgba(100,60,0,0.1))",
              border: "2px solid rgba(245,158,11,0.4)",
              boxShadow: "0 0 60px rgba(245,158,11,0.15)",
            }}
          >
            <Gift className="text-yellow-400 w-16 h-16 mx-auto mb-6" />
            <h3 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON MUSK'S WORLD GIVEAWAY PROGRAMME
            </h3>
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed text-left max-w-3xl mx-auto mb-8">
              <p>
                Elon Musk has always believed in giving back — and the Elon Musk's World programme takes
                that belief and puts it into direct action. Through the exclusive Giveaway Programme,
                active members are entered into regular draws for extraordinary prizes, including fully
                funded Tesla vehicles, SpaceX launch experience packages, Starlink installations, and
                direct investment grants into Elon Musk company portfolios. This is not a lottery.
                This is a structured giving programme designed to reward loyalty and participation.
              </p>
              <p>
                Members at every tier are automatically entered, with higher-tier members receiving
                multiple entries per draw cycle. Gold members and above also qualify for the Investment
                Matching Programme — where Elon Musk's World matches a percentage of every verified
                investment made through our platform into Tesla, SpaceX private shares, and xAI,
                amplifying your returns from day one. It is the most generous programme of its kind
                in the world, and it exists because Elon Musk's greatest ambition has always been to
                spread prosperity alongside innovation.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              {[
                { icon: <TrendingUp className="text-yellow-400 w-8 h-8 mx-auto mb-3" />, title: "Investment Matching", desc: "Gold members and above receive investment matching on verified Tesla and xAI portfolio contributions." },
                { icon: <Gift className="text-yellow-400 w-8 h-8 mx-auto mb-3" />, title: "Monthly Giveaways", desc: "Every active member is automatically entered into monthly draws for Tesla vehicles, Starlink kits, and cash prizes." },
                { icon: <Award className="text-yellow-400 w-8 h-8 mx-auto mb-3" />, title: "Loyalty Rewards", desc: "The longer you stay as a member, the more your reward multiplier grows. Long-term members earn bonus draws and VIP prizes." },
              ].map((c) => (
                <div key={c.title} className="rounded-2xl p-5 text-center" style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}>
                  {c.icon}
                  <div className="font-black text-white mb-2">{c.title}</div>
                  <p className="text-gray-400 text-sm leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
            <WhatsAppButton label="Enter the Giveaway — Contact Us on WhatsApp" />
          </div>

          {/* How people have been investing */}
          <div
            className="rounded-3xl p-8 md:p-12 text-left"
            style={{
              background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(20,50,100,0.1))",
              border: "1px solid rgba(59,130,246,0.25)",
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="text-blue-400 w-10 h-10" />
              <h3 className="text-2xl font-black text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>
                HOW PEOPLE HAVE BEEN INVESTING WITH ELON MUSK'S WORLD
              </h3>
            </div>
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed mb-8">
              <p>
                The story of investing in Elon Musk's companies is one of the most remarkable financial
                narratives of the twenty-first century. When Tesla went public in June 2010 at just
                $17 per share, the overwhelming consensus among Wall Street analysts was that it would
                fail within two years. Those who trusted Elon Musk's vision — ordinary people, not
                hedge funds — bought shares and held them. By 2021, those shares were worth over $400
                each, representing a return of more than 2,300 percent. Thousands of everyday investors
                became millionaires simply by believing in one man's relentless vision.
              </p>
              <p>
                Through Elon Musk's World, members gain access to investment guidance, briefings, and
                portfolio support that was previously available only to institutional investors. Our
                Gold, Platinum, VIP, and VVIP members receive regular video briefings from our
                investment analysts, private portfolio reviews, and early-access intelligence on
                upcoming company developments that could significantly impact asset values. Countless
                members have used these tools to make confident, informed investment decisions that
                have transformed their financial futures.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                { name: "Marcus D.", loc: "Miami, USA", flag: "🇺🇸", text: "I invested $10,000 into Tesla in 2020 following the guidance I received from my Gold membership briefing. By 2024, that investment had grown to over $170,000. The briefings are absolutely worth every cent of the membership fee.", rating: 5 },
                { name: "Patricia N.", loc: "New York, USA", flag: "🇺🇸", text: "The investment matching programme through my Platinum membership doubled the effective size of my initial Tesla portfolio contribution. I have never seen a programme like it. My returns have been extraordinary.", rating: 5 },
                { name: "Sophie R.", loc: "London, UK", flag: "🇬🇧", text: "I was completely new to investing before joining Elon Musk's World. The briefings explained everything clearly, my portfolio has grown consistently, and the WhatsApp team has answered every question I have ever had within minutes.", rating: 5 },
                { name: "Tyler B.", loc: "Toronto, Canada", flag: "🇨🇦", text: "The monthly giveaway drew me in, but the investment guidance kept me here. I won a Starlink kit in the draw and my Tesla portfolio has grown by 340% in 18 months. This programme is genuinely life-changing.", rating: 5 },
              ].map((r, i) => (
                <div key={i} className="rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <StarRating count={r.rating} />
                  <p className="text-gray-300 text-sm leading-relaxed my-3">"{r.text}"</p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-lg">{r.flag}</span>
                    <span className="text-white font-semibold">{r.name}</span>
                    <span className="text-gray-500">· {r.loc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ TESLA ══ */}
      <section id="tesla" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(180,0,0,0.2) 0%, transparent 55%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-red-400 font-bold tracking-widest text-sm mb-3">ELECTRIC REVOLUTION</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              <SiTesla className="inline text-red-500 mr-3" />
              TESLA <span className="text-red-400">MOTORS</span>
            </h2>
          </div>

          {/* Tesla video preview */}
          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl" style={{ boxShadow: "0 0 60px rgba(220,38,38,0.3)" }}>
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full"
              style={{ maxHeight: "480px", objectFit: "cover" }}
              poster={teslaLogo}
            >
              <source src="/tesla-preview.mov" type="video/mp4" />
              <source src="/tesla-preview.mov" type="video/quicktime" />
              <img src={teslaLogo} alt="Tesla preview" className="w-full" />
            </video>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start mb-14">
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>
                Founded in 2003 and transformed under Elon Musk's leadership from 2004, Tesla is more
                than a car company — it is living proof that sustainable energy and extraordinary
                performance can coexist in the same machine. With over five million vehicles on roads
                worldwide and gigafactories operating across the United States, Germany, China, and
                beyond, Tesla is the undisputed global leader in electric vehicle technology.
              </p>
              <p>
                Every Tesla vehicle updates itself over the air like a smartphone, becoming more
                capable with every passing month without a visit to a dealership. Tesla's Autopilot
                and Full Self-Driving systems are the most advanced driver-assistance technologies
                available to the general public. And the Optimus humanoid robot — designed to
                perform physical labour alongside humans — represents the next frontier of
                Elon Musk's relentless drive to build a better world.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <img src={teslaLogo} alt="Tesla brand" className="w-full rounded-2xl shadow-xl"
                style={{ boxShadow: "0 0 40px rgba(220,38,38,0.3)" }} />
              <img src={teslaOptimus} alt="Tesla Optimus humanoid robot" className="w-full rounded-2xl shadow-xl" />
            </div>
          </div>

          {/* ── Car models ── */}
          <h3 className="text-2xl font-black text-white mb-8 text-center">
            Order Your Tesla — New &amp; Pre-Owned Models
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {teslaModels.map((car) => (
              <div
                key={car.name}
                data-testid={`car-${car.name}`}
                className="card-hover rounded-2xl overflow-hidden"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                {/* Branded coloured header instead of image */}
                <div
                  className="relative h-36 flex flex-col items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${car.color}22, ${car.color}44)`, borderBottom: `1px solid ${car.color}44` }}
                >
                  <SiTesla className="text-6xl mb-2" style={{ color: car.color }} />
                  <span className="font-black text-white text-base tracking-wider" style={{ fontFamily: "Orbitron, sans-serif" }}>{car.name}</span>
                  <span
                    className={`absolute top-3 right-3 text-xs font-black px-3 py-1 rounded-full ${car.type === "New" ? "bg-green-600 text-white" : "bg-orange-600 text-white"}`}
                  >
                    {car.type} · {car.year}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{car.desc}</p>
                  {/* Full price then monthly clearly below */}
                  <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.2)" }}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-400 text-sm">Full Price</span>
                      <span className="text-white font-black text-lg">{car.price}</span>
                    </div>
                    <div className="h-px mb-2" style={{ background: "rgba(255,255,255,0.08)" }} />
                    <div className="flex justify-between items-center">
                      <span className="text-red-400 text-sm font-bold">Pay Monthly</span>
                      <span className="text-red-400 font-black text-2xl">{car.monthly}</span>
                    </div>
                  </div>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center py-3 rounded-xl text-white font-black text-sm transition-all hover:opacity-90"
                    style={{ background: "#dc2626" }}
                  >
                    Order via WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Monthly payment callout */}
          <div
            className="rounded-3xl p-8 md:p-12 text-center mb-10"
            style={{
              background: "linear-gradient(135deg, rgba(180,0,0,0.2), rgba(100,0,0,0.1))",
              border: "2px solid rgba(220,38,38,0.6)",
              boxShadow: "0 0 60px rgba(220,38,38,0.2)",
            }}
          >
            <div className="text-red-400 font-bold tracking-widest text-sm mb-3">MOST POPULAR — FLEXIBLE OPTION</div>
            <div className="text-5xl md:text-6xl font-black text-white mb-3" style={{ fontFamily: "Orbitron, sans-serif" }}>
              PAY MONTHLY
            </div>
            <div className="text-3xl md:text-4xl font-black text-red-400 mb-5">FROM AS LOW AS $2,000 / MONTH</div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-6">
              Own your dream Tesla without paying the full purchase price upfront. Our flexible monthly
              installment plan means you can drive the future today, from as little as $2,000 per month,
              with absolutely no hidden fees and full ownership at the end of your agreed plan term.
            </p>
            <div className="flex flex-wrap justify-center gap-5 text-sm mb-8">
              {["No hidden fees", "Full ownership at end of term", "Available on all Tesla models", "Delivery in 2–4 weeks worldwide"].map((t) => (
                <div key={t} className="flex items-center gap-2 text-green-400 font-medium">
                  <CheckCircle className="w-4 h-4" /> {t}
                </div>
              ))}
            </div>
            <WhatsAppButton label="Start Your Monthly Payment Plan — WhatsApp Us" />
          </div>

          {/* Tesla reviews */}
          <h3 className="text-2xl font-black text-white mb-6 text-center">Tesla Owner Reviews</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: "James T.", loc: "New York, USA", flag: "🇺🇸", text: "I ordered my Model Y through the monthly plan and it was the smoothest purchase experience of my life. The car arrived in three weeks and exceeded every single expectation I had. The Autopilot is genuinely extraordinary." },
              { name: "Sarah M.", loc: "Los Angeles, USA", flag: "🇺🇸", text: "Owning a Tesla Model 3 on the monthly payment scheme was the best financial decision I have ever made. I spend less per month than I used to spend on fuel, and the car is absolutely breathtaking." },
              { name: "David R.", loc: "Texas, USA", flag: "🇺🇸", text: "The Cybertruck is unlike anything I have ever driven. It turns heads absolutely everywhere. The WhatsApp team walked me through the entire ordering process in under an hour. World-class service." },
              { name: "Michael B.", loc: "Florida, USA", flag: "🇺🇸", text: "I have now owned four Teslas through this programme. Each delivery has been seamless from start to finish. The monthly plan freed up my capital for investments, and the cars are simply incredible machines." },
              { name: "Linda K.", loc: "Chicago, USA", flag: "🇺🇸", text: "I was nervous about buying a car on a monthly plan, but the team put every one of my concerns to rest immediately. My Model S arrived on time, perfectly prepared. I could not possibly be happier." },
              { name: "Robert A.", loc: "Seattle, USA", flag: "🇺🇸", text: "The Roadster reservation was worth every single penny. The monthly plan made it accessible to me. Elon Musk's team continues to raise the bar in every single aspect of what a car can be." },
              { name: "Kevin P.", loc: "Atlanta, USA", flag: "🇺🇸", text: "Five years ago I invested in Tesla stock through this platform and today I am driving the car those profits helped pay for. The full circle of the Elon Musk's World experience is simply unmatched anywhere on earth." },
              { name: "Emma W.", loc: "London, United Kingdom", flag: "🇬🇧", text: "Ordering a Tesla from the UK through the Elon Musk's World programme was completely straightforward. The team handled all the logistics, and my Model Y arrived in perfect condition. Absolutely brilliant service." },
              { name: "Oliver H.", loc: "Manchester, United Kingdom", flag: "🇬🇧", text: "As a UK customer I was not initially sure this would work for me, but the experience was completely flawless from my very first WhatsApp message to delivery day. My Model 3 is the best car I have ever owned." },
              { name: "Nathan C.", loc: "Toronto, Canada", flag: "🇨🇦", text: "I ordered a Model X through the monthly plan from Canada. The team arranged everything including Canadian delivery. The Falcon Wing doors alone are worth every single dollar. Absolutely love this car." },
            ].map((r, i) => (
              <div
                key={i}
                data-testid={`tesla-review-${i}`}
                className="card-hover rounded-2xl p-5 flex flex-col gap-3"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <StarRating />
                <p className="text-gray-300 text-sm leading-relaxed flex-1">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                    style={{ background: `hsl(${i * 36},60%,35%)` }}
                  >
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{r.name}</div>
                    <div className="text-gray-500 text-xs">{r.flag} {r.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton label="Order Your Tesla Now — WhatsApp Available 24/7" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ MEMBERSHIP ══ */}
      <section id="membership" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 80% 30%, rgba(0,20,80,0.4) 0%, transparent 60%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-yellow-400 font-bold tracking-widest text-sm mb-3">EXCLUSIVE PROGRAMME</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON MUSK'S WORLD <span className="text-yellow-400">MEMBERSHIP</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
              Choose your membership tier and unlock the full power of the Elon Musk ecosystem.
              Every tier grants access to all Elon Musk companies. The higher you go, the greater
              the benefits, the deeper the access, and the more extraordinary your experience becomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {[
              {
                tier: "STANDARD", price: "$500", period: "/ year", color: "#6b7280", glow: "rgba(107,114,128,0.2)",
                badge: "Entry Level",
                perks: ["Membership card valid across all Elon Musk companies", "Priority Tesla test drive registration", "Quarterly investment briefing newsletter", "10% Starlink subscription discount", "24/7 WhatsApp support access", "One-day worldwide card delivery"],
                review: { name: "James A.", loc: "New York, USA", flag: "🇺🇸", text: "The Standard card got me a Tesla test drive appointment that would otherwise have taken months. Worth every cent." },
              },
              {
                tier: "SILVER", price: "$1,200", period: "/ year", color: "#94a3b8", glow: "rgba(148,163,184,0.2)",
                badge: "Popular Choice",
                perks: ["All Standard benefits included", "20% Starlink hardware discount", "Early Tesla vehicle delivery priority", "Access to xAI / Grok premium features", "SpaceX insider newsletter", "Dedicated WhatsApp relationship manager"],
                review: { name: "Sarah K.", loc: "Houston, USA", flag: "🇺🇸", text: "The Silver tier gave me Grok premium access and a dedicated WhatsApp manager. Phenomenal value for the price." },
              },
              {
                tier: "GOLD", price: "$2,500", period: "/ year", color: "#f59e0b", glow: "rgba(245,158,11,0.25)",
                badge: "Best Value",
                perks: ["All Silver benefits included", "Tesla Gigafactory tour invitation", "30% Starlink hardware discount", "$500 annual Tesla service credit", "Early access to new Tesla models before public launch", "Quarterly live investment briefing via video call"],
                review: { name: "Marcus D.", loc: "Miami, USA", flag: "🇺🇸", text: "The Gold card Gigafactory tour was the highlight of my year. Walking through and watching the robots build Cybertrucks live — breathtaking." },
              },
              {
                tier: "PLATINUM", price: "$5,000", period: "/ year", color: "#38bdf8", glow: "rgba(56,189,248,0.25)",
                badge: "Elite Access",
                perks: ["All Gold benefits included", "SpaceX launch event invitation (annually)", "Neuralink trial programme eligibility", "Personal investment advisor — monthly 1-on-1 calls", "Zero-fee Tesla vehicle transactions", "Platinum-engraved card with holographic seal"],
                review: { name: "Rachel P.", loc: "San Francisco, USA", flag: "🇺🇸", text: "I watched a Falcon 9 launch live from the VIP area as a Platinum member. Tears streamed down my face. This membership changed my life." },
              },
              {
                tier: "VIP", price: "$12,000", period: "/ year", color: "#a855f7", glow: "rgba(168,85,247,0.3)",
                badge: "Prestige",
                perks: ["All Platinum benefits included", "Priority Neuralink trial registration", "VIP SpaceX facility access and executive briefing", "Two complimentary Tesla annual service packages", "Personal concierge for all Elon Musk company requests", "Annual meet-and-greet with senior company executives"],
                review: { name: "Anthony L.", loc: "Chicago, USA", flag: "🇺🇸", text: "The VIP concierge service is extraordinary. Whatever I need — a Tesla change, a Starlink upgrade, a Neuralink appointment — handled within the hour." },
              },
              {
                tier: "VVIP", price: "$25,000", period: "/ year", color: "#f43f5e", glow: "rgba(244,63,94,0.35)",
                badge: "ULTIMATE TIER",
                perks: ["All VIP benefits included", "Private annual dinner with Elon Musk's World executives", "Tesla Roadster priority allocation", "Direct SpaceX Starship mission briefings", "Unlimited Starlink across all properties", "Lifetime membership option at an exclusive rate", "Diamond-engraved 24-karat gold-accent card"],
                review: { name: "William F.", loc: "Dallas, USA", flag: "🇺🇸", text: "The VVIP membership is not a membership — it is a complete lifestyle. My diamond card opens doors I did not even know existed." },
              },
            ].map((m, idx) => (
              <div
                key={m.tier}
                data-testid={`membership-${m.tier}`}
                className={`relative card-hover rounded-3xl p-7 flex flex-col border ${idx === 5 ? "lg:col-span-3 lg:max-w-2xl lg:mx-auto w-full" : ""}`}
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(0,0,0,0.3))",
                  borderColor: m.color + "55",
                  boxShadow: `0 0 40px ${m.glow}`,
                }}
              >
                {idx === 2 && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-xs font-black px-4 py-1 rounded-full tracking-widest">
                    MOST POPULAR
                  </div>
                )}
                <div className="mb-5">
                  <div className="text-xs font-black tracking-widest mb-1" style={{ color: m.color }}>{m.badge}</div>
                  <div className="text-2xl font-black text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>{m.tier}</div>
                  <div className="mt-2">
                    <span className="text-4xl font-black" style={{ color: m.color }}>{m.price}</span>
                    <span className="text-gray-500 text-sm ml-1">{m.period}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 flex-1 mb-5">
                  {m.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: m.color }} />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl p-4 mb-5" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <StarRating />
                  <p className="text-gray-400 text-xs leading-relaxed mt-2 italic">"{m.review.text}"</p>
                  <div className="text-gray-500 text-xs mt-2 font-semibold">{m.review.flag} {m.review.name} · {m.review.loc}</div>
                </div>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center font-black py-3.5 rounded-2xl text-white transition-all hover:opacity-90"
                  style={{ background: m.color, boxShadow: `0 4px 20px ${m.glow}` }}
                >
                  Get {m.tier} Membership
                </a>
              </div>
            ))}
          </div>

          {/* Premium sample membership card */}
          <div className="flex flex-col items-center gap-6 mb-10">
            <div className="text-center mb-2">
              <div className="text-yellow-400 font-bold tracking-widest text-sm mb-1">SAMPLE MEMBERSHIP CARD</div>
              <p className="text-gray-500 text-sm">Your personalised card is delivered worldwide within 24 hours of joining</p>
            </div>
            <div
              className="relative w-full max-w-md mx-auto rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #1a0a2e 0%, #16213e 35%, #0f3460 65%, #1a0a2e 100%)",
                border: "1.5px solid rgba(212,175,55,0.6)",
                boxShadow: "0 0 80px rgba(168,85,247,0.35), 0 0 30px rgba(212,175,55,0.2)",
                animation: "floatCard 5s ease-in-out infinite",
              }}
            >
              {/* Gold shimmer strip at top */}
              <div style={{ height: "4px", background: "linear-gradient(90deg, #b8860b, #ffd700, #daa520, #ffd700, #b8860b)", backgroundSize: "200% 100%", animation: "aurora 3s ease infinite" }} />

              <div className="p-8">
                {/* Top row: brand + verified + tier icon */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-yellow-300 text-xs tracking-widest font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>ELON MUSK'S WORLD</span>
                      {/* Verified green tick */}
                      <span
                        className="flex items-center justify-center w-5 h-5 rounded-full text-white text-xs font-black"
                        style={{ background: "#16a34a", boxShadow: "0 0 8px rgba(34,197,94,0.7)" }}
                        title="Verified Official Member"
                      >✓</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white text-2xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>VVIP MEMBER</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-green-400 text-xs font-semibold">VERIFIED &amp; ACTIVE</span>
                    </div>
                  </div>
                  {/* Gold diamond badge */}
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #b8860b, #ffd700, #daa520)", boxShadow: "0 0 25px rgba(212,175,55,0.5)" }}
                  >
                    <span className="text-black text-3xl font-black">✦</span>
                  </div>
                </div>

                {/* Card number */}
                <div className="text-xl font-mono tracking-[0.3em] text-gray-200 mb-6">
                  •••• &nbsp;•••• &nbsp;•••• &nbsp;2026
                </div>

                {/* Member info grid */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div>
                    <div className="text-gray-500 text-xs tracking-widest mb-1">MEMBER NAME</div>
                    <div className="text-white font-bold text-sm">YOUR NAME</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs tracking-widest mb-1">VALID THRU</div>
                    <div className="text-white font-bold text-sm">12 / 2031</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs tracking-widest mb-1">MEMBER SINCE</div>
                    <div className="text-yellow-400 font-bold text-sm">2026</div>
                  </div>
                </div>

                {/* Elon Musk signature */}
                <div className="pt-4" style={{ borderTop: "1px solid rgba(212,175,55,0.25)" }}>
                  <div className="flex items-end justify-between">
                    <div>
                      {/* SVG signature-style text */}
                      <svg width="160" height="44" viewBox="0 0 160 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 36 C20 10, 30 8, 38 20 C42 28, 38 36, 30 30" stroke="#d4af37" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
                        <path d="M42 18 C55 6, 68 8, 72 20 C76 32, 66 36, 58 28 C68 26, 76 28, 80 34" stroke="#d4af37" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
                        <path d="M84 14 C88 8, 96 8, 98 16 C100 24, 94 32, 88 28 C96 26, 104 24, 110 18" stroke="#d4af37" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
                        <path d="M114 12 L118 36 M114 22 L126 22" stroke="#d4af37" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
                        <path d="M130 14 C134 6, 145 8, 148 18 C151 28, 144 36, 136 30" stroke="#d4af37" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
                      </svg>
                      <div className="text-gray-500 text-xs tracking-widest mt-1">Elon R. Musk — Authorised Signature</div>
                    </div>
                    <div className="text-right">
                      <div className="text-yellow-400 text-xs font-black tracking-widest">WORLD ACCESS</div>
                      <div className="text-gray-500 text-xs">All Companies</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gold shimmer strip at bottom */}
              <div style={{ height: "4px", background: "linear-gradient(90deg, #b8860b, #ffd700, #daa520, #ffd700, #b8860b)", backgroundSize: "200% 100%", animation: "aurora 3s ease infinite reverse" }} />
            </div>

            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-green-400 font-semibold">
                <CheckCircle className="w-4 h-4" /> Verified official card — delivered worldwide within 24 hours
              </div>
              <div className="text-gray-500 text-sm">Valid across Tesla · SpaceX · xAI · Starlink · Neuralink · X Corp and more</div>
            </div>
          </div>
          <div className="flex justify-center">
            <WhatsAppButton label="Get Your Membership Card Now — WhatsApp Us" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ SPACEX ══ */}
      <section id="spacex" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,0,60,0.5) 0%, transparent 60%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-blue-400 font-bold tracking-widest text-sm mb-3">AMONG THE STARS</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              <SiSpacex className="inline mr-3" />
              <span className="text-blue-400">SPACEX</span>
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-14">
            <div>
              <img
                src={cybertruckStarship}
                alt="SpaceX Starship rocket alongside Tesla Cybertruck"
                className="w-full rounded-2xl shadow-2xl"
                style={{ boxShadow: "0 0 50px rgba(59,130,246,0.2)" }}
              />
            </div>
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>
                Founded in 2002, SpaceX represents perhaps the most audacious private enterprise
                in the history of human civilisation. When Elon Musk started the company, only
                governments could send humans to space. Today, SpaceX is the most successful
                launch organisation on earth, having flown more orbital missions than any other
                entity in the world. It is a complete revolution in what private enterprise can achieve.
              </p>
              <p>
                SpaceX's Falcon 9 rocket was the first orbital-class rocket ever to successfully
                land and be reflown — a feat that permanently changed the economics of space access.
                The Starship rocket, the most powerful ever built with 33 Raptor engines producing
                over 16 million pounds of thrust, is designed to carry humans to the Moon and
                ultimately to Mars, making humanity a truly multi-planetary species for the first
                time in the four-billion-year history of life on Earth.
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-black text-white mb-6 text-center">SpaceX Member Reviews</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: "Carlos M.", loc: "Los Angeles, USA", flag: "🇺🇸", text: "I attended a Falcon 9 launch at Cape Canaveral through my Platinum membership. The ground shook beneath my feet. The sky turned orange. Every single person around me was weeping. The most powerful experience of my life." },
              { name: "Amanda J.", loc: "Houston, USA", flag: "🇺🇸", text: "The SpaceX briefing I received as a Gold member was mind-blowing. Learning about the Mars mission timeline from people actually building it left me completely speechless. Elon Musk's team are not dreamers — they are doers." },
              { name: "Brian T.", loc: "Seattle, USA", flag: "🇺🇸", text: "My VIP access to Starbase in Boca Chica was absolutely surreal. Standing next to Starship, the tallest rocket ever constructed, and understanding this machine will carry humans to Mars — no words are adequate." },
              { name: "Patricia N.", loc: "New York, USA", flag: "🇺🇸", text: "The SpaceX insider newsletter I receive as a member is extraordinary. The level of detail about upcoming missions and technological breakthroughs is something you simply cannot find anywhere else on earth." },
              { name: "Steve H.", loc: "Florida, USA", flag: "🇺🇸", text: "I watched a Dragon capsule return from the ISS live from a boat off the Florida coast through my Platinum membership. Seeing it splash down was an experience I will cherish for the rest of my life." },
              { name: "George L.", loc: "Texas, USA", flag: "🇺🇸", text: "The VIP launch event was beyond any description I can give. Elon Musk himself briefly greeted VIP guests before the Starship test. I shook his hand. That single moment was worth every dollar of my membership." },
              { name: "Daniel W.", loc: "Chicago, USA", flag: "🇺🇸", text: "I invested in SpaceX indirectly through the portfolio guidance from my Gold membership briefing. The returns have been outstanding. Elon Musk is simply operating at a level nobody else on earth can currently match." },
              { name: "Sophie R.", loc: "London, United Kingdom", flag: "🇬🇧", text: "I travelled from London to watch the Starship orbital test as a Platinum member. SpaceX arranged VIP viewing with commentary from an actual aerospace engineer. Completely unforgettable in every way." },
              { name: "James N.", loc: "Manchester, United Kingdom", flag: "🇬🇧", text: "The SpaceX updates through my Gold membership have completely changed how I understand the future. Elon Musk is not just building rockets — he is writing the opening chapters of a multi-planetary human story." },
              { name: "Tyler B.", loc: "Toronto, Canada", flag: "🇨🇦", text: "As a Canadian member I was slightly worried about exclusions, but everything was fully available. The SpaceX launch experience arranged through my Platinum membership was genuinely the trip of a lifetime." },
            ].map((r, i) => (
              <div
                key={i}
                data-testid={`spacex-review-${i}`}
                className="card-hover rounded-2xl p-5 flex flex-col gap-3"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <StarRating />
                <p className="text-gray-300 text-sm leading-relaxed flex-1">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                    style={{ background: `hsl(${i * 36 + 200},55%,35%)` }}
                  >
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{r.name}</div>
                    <div className="text-gray-500 text-xs">{r.flag} {r.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton label="Access SpaceX Benefits — Contact Us on WhatsApp" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ NEURALINK ══ */}
      <section id="neuralink" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(80,0,120,0.25) 0%, transparent 55%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-purple-400 font-bold tracking-widest text-sm mb-3">THE FUTURE OF THE HUMAN MIND</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              <Brain className="inline text-purple-400 mr-3" />
              <span className="text-purple-400">NEURALINK</span>
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-10">
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>
                Of all Elon Musk's ventures, Neuralink may be the one that most profoundly changes
                what it means to be human. Founded in 2016, the company is developing ultra-high
                bandwidth brain-machine interfaces — implantable chips that connect the human brain
                directly to computers, giving people extraordinary new capabilities and restoring
                functions lost through injury or disease.
              </p>
              <p>
                In January 2024, Neuralink achieved a historic milestone when its first human patient
                received an implant. Within weeks, that individual — a quadriplegic man who had lost
                all movement in his limbs — was controlling a computer cursor with pure thought alone,
                playing chess, and browsing the internet using only his mind. The scientific and
                medical community was astonished. Platinum members and above are eligible to register
                for the Neuralink clinical trial programme, placing them among the very first human
                beings on earth to experience this technology.
              </p>
            </div>
            <div className="rounded-2xl p-8 space-y-4" style={{ background: "rgba(168,85,247,0.07)", border: "1px solid rgba(168,85,247,0.25)", boxShadow: "0 0 40px rgba(168,85,247,0.1)" }}>
              <div className="flex items-center gap-3 mb-2">
                <Brain className="text-purple-400 w-7 h-7" />
                <h3 className="text-lg font-black text-white">What Neuralink Makes Possible</h3>
              </div>
              {[
                "Restoring full motor function to paralysed patients through neural bridging",
                "Treating neurological conditions including depression, epilepsy, and Parkinson's",
                "Enabling thought-to-text communication faster than physical typing",
                "Memory enhancement and cognitive augmentation for healthy individuals",
                "Direct brain-to-computer symbiosis between human intelligence and AI",
              ].map((f) => (
                <div key={f} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                  <CheckCircle className="text-purple-400 w-4 h-4 flex-shrink-0 mt-0.5" />
                  {f}
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <WhatsAppButton label="Enquire About Neuralink Access — WhatsApp Us" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ DOGE + X + xAI + STARLINK ══ */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-green-400 font-bold tracking-widest text-sm mb-3">MORE COMPANIES</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              THE FULL <span className="text-green-400">ECOSYSTEM</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="rounded-2xl p-7" style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.25)", boxShadow: "0 0 30px rgba(34,197,94,0.08)" }}>
              <div className="flex items-center gap-4 mb-5">
                <img src={dogelogo} alt="DOGE — Department of Government Efficiency" className="w-20 h-20 object-contain rounded-xl" />
                <div>
                  <div className="text-green-400 text-xs font-black tracking-widest mb-1">WHITE HOUSE ADVISORY</div>
                  <div className="text-xl font-black text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>DOGE</div>
                  <div className="text-gray-400 text-sm">Department of Government Efficiency</div>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed text-sm">
                Appointed by President Trump in early 2025, Elon Musk's Department of Government
                Efficiency has already saved the American taxpayer hundreds of billions of dollars
                by cutting redundant programmes, modernising federal technology, and applying the
                same relentless efficiency philosophy that built Tesla and SpaceX to the machinery
                of the US government. It is the most transformative federal reform in modern history.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <div className="rounded-2xl p-6 flex-1" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <div className="flex items-center gap-3 mb-3">
                  <SiX className="text-white text-3xl" />
                  <div>
                    <div className="text-white font-black">X Corp — The Everything App</div>
                    <div className="text-gray-400 text-sm">Acquired for $44 billion · 500M+ monthly users</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Rebranded from Twitter to X, Elon Musk's vision is the world's first true everything
                  app — combining social media, payments, video, news, and AI into a single platform.
                </p>
              </div>
              <div className="rounded-2xl p-6 flex-1" style={{ background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.2)" }}>
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="text-blue-400 text-3xl" />
                  <div>
                    <div className="text-white font-black">xAI &amp; Grok</div>
                    <div className="text-gray-400 text-sm">Founded 2023 · Valued at $50B+</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Elon Musk's AI company, built with truth as its north star. Grok has real-time
                  internet access and is designed to be maximally curious and honest. Gold members
                  and above enjoy full Grok premium access.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl p-8 mb-8" style={{ background: "rgba(6,182,212,0.05)", border: "1px solid rgba(6,182,212,0.2)", boxShadow: "0 0 30px rgba(6,182,212,0.08)" }}>
            <div className="flex items-center gap-3 mb-4">
              <Globe className="text-cyan-400 w-8 h-8" />
              <div>
                <div className="text-white font-black text-xl">Starlink — The Internet from Space</div>
                <div className="text-gray-400 text-sm">6,000+ satellites · 100+ countries · 10M+ users</div>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Starlink has accomplished what governments and technology giants declared impossible for
              decades — bringing fast, reliable, low-latency broadband internet to virtually every corner
              of the earth, including the most remote regions of Africa, the Pacific, and the Arctic.
              With over six thousand satellites now in orbit and hundreds more launching monthly, Starlink
              is the backbone of a connected, equal-access digital future. Members at every tier receive
              Starlink discounts, with VVIP members enjoying unlimited Starlink access across all properties.
            </p>
          </div>
          <div className="flex justify-center">
            <WhatsAppButton label="Get Access to All Companies — WhatsApp 24/7" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ WHATSAPP CONTACT ══ */}
      <section id="contact" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,60,20,0.3) 0%, transparent 60%)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-green-400 font-bold tracking-widest text-sm mb-3">REACH US INSTANTLY</div>
          <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ fontFamily: "Orbitron, sans-serif" }}>
            LET'S START A <span className="text-green-400">CONVERSATION</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Our verified Elon Musk's World team is active on WhatsApp every hour of every day.
            Whether you are ordering a Tesla, joining the membership programme, asking about
            investment opportunities, or simply wanting to learn more — we respond immediately.
          </p>
          <div
            className="rounded-3xl p-10 mb-8"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(34,197,94,0.3)", boxShadow: "0 0 50px rgba(34,197,94,0.1)" }}
          >
            <div className="relative inline-block mb-6">
              <SiWhatsapp className="text-green-400 text-8xl" />
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-400"
                style={{ animation: "ripple 2s ease-out infinite", boxShadow: "0 0 0 0 rgba(74,222,128,0.5)" }}
              />
            </div>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="whatsapp-main"
              className="block mb-3 font-black text-2xl text-white py-6 px-14 rounded-full transition-all hover:opacity-90 mx-auto w-fit"
              style={{ background: "#16a34a", boxShadow: "0 0 40px rgba(34,197,94,0.4)" }}
            >
              <SiWhatsapp className="inline mr-3 text-3xl" />
              Chat on WhatsApp Now
            </a>
            <div className="flex items-center justify-center gap-1.5 text-green-400 text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Typically replies immediately · No waiting
            </div>
            <p className="text-gray-500 text-sm mb-8">
              This is a verified WhatsApp channel — approved by the Elon Musk's World programme
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              {[
                { label: "Availability", val: "24 Hours / 7 Days" },
                { label: "Response Time", val: "Immediate" },
                { label: "Verification", val: "Official Channel" },
                { label: "Languages", val: "EN · AR · FR · ES" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl p-4" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)" }}>
                  <CheckCircle className="text-green-400 w-5 h-5 mx-auto mb-2" />
                  <div className="font-bold text-white">{item.val}</div>
                  <div className="text-gray-500 text-xs mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
          <a
            href="https://x.com/elonmusk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold px-7 py-3.5 rounded-full transition-all"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)" }}
            data-testid="follow-x-btn"
          >
            <SiX className="text-xl" /> Follow @elonmusk on X
          </a>
        </div>
      </section>

      <SectionDivider />

      {/* ══ MOTIVATIONAL QUOTES ══ */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-red-400 font-bold tracking-widest text-sm mb-8">WORDS TO LIVE BY</div>
          <blockquote
            className="text-3xl md:text-4xl font-black leading-tight text-white mb-4 italic"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            "When something is important enough, you do it even if the odds are not in your favour."
          </blockquote>
          <p className="text-red-400 font-black text-lg mb-10">— Elon Musk</p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              "Persistence is very important. You should not give up unless you are absolutely forced to give up.",
              "The first step is to establish that something is possible — then probability will occur.",
              "I think it is possible for ordinary people to choose to be extraordinary.",
            ].map((q) => (
              <div key={q} className="rounded-2xl p-6 italic text-gray-400 text-sm leading-relaxed" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(220,38,38,0.15)" }}>
                "{q}"
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ SUPPORTING COMPANIES ══ */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-gray-500 font-bold tracking-widest text-sm mb-4">RECOGNISED &amp; SUPPORTED IN AMERICA</div>
          <h3 className="text-3xl font-black text-white mb-10" style={{ fontFamily: "Orbitron, sans-serif" }}>
            COMPANIES SUPPORTING <span className="text-red-400">ELON MUSK'S VISION</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-5 mb-12">
            {[
              { icon: <SiTesla className="text-3xl text-red-500" />, name: "Tesla" },
              { icon: <SiSpacex className="text-3xl text-white" />, name: "SpaceX" },
              { icon: <SiX className="text-3xl text-white" />, name: "X Corp" },
              { icon: <Rocket className="text-3xl text-blue-400" />, name: "NASA (Partner)" },
              { icon: <Zap className="text-3xl text-yellow-400" />, name: "US Dept. of Energy" },
              { icon: <Shield className="text-3xl text-green-400" />, name: "DOGE" },
              { icon: <Globe className="text-3xl text-cyan-400" />, name: "Starlink" },
              { icon: <Brain className="text-3xl text-purple-400" />, name: "Neuralink" },
              { icon: <Award className="text-3xl text-orange-400" />, name: "The Boring Company" },
              { icon: <MessageCircle className="text-3xl text-blue-500" />, name: "xAI" },
            ].map((c) => (
              <div
                key={c.name}
                className="card-hover rounded-xl p-5 text-center flex flex-col items-center gap-2 w-28"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {c.icon}
                <span className="text-gray-400 text-xs leading-tight">{c.name}</span>
              </div>
            ))}
          </div>
          {/* USA ONLY */}
          <div className="flex flex-col items-center gap-3">
            <div className="text-8xl">🇺🇸</div>
            <p className="text-gray-400 font-black text-lg" style={{ fontFamily: "Orbitron, sans-serif" }}>
              PROUDLY OPERATING IN THE UNITED STATES OF AMERICA
            </p>
            <p className="text-gray-600 text-sm max-w-xl mx-auto">
              Elon Musk's companies are headquartered in the USA, employ hundreds of thousands of
              American workers, and are committed to maintaining America's technological leadership
              for generations to come.
            </p>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="py-12 px-4" style={{ borderTop: "1px solid rgba(220,38,38,0.15)", background: "#030105" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center mb-6">
            <SiX className="text-white text-5xl" />
          </div>
          <div className="text-center mb-6">
            <span className="font-black text-white text-2xl tracking-widest" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON MUSK'S<span className="text-red-500"> WORLD</span>
            </span>
            <p className="text-gray-600 text-sm mt-2">The World's Premier Elon Musk Portal · Est. 2002</p>
          </div>
          <div className="flex flex-wrap justify-center gap-5 mb-6 text-sm text-gray-600">
            {["Tesla", "SpaceX", "X Corp", "Neuralink", "DOGE", "xAI", "Starlink", "The Boring Company"].map((c) => (
              <span key={c} className="hover:text-red-400 cursor-pointer transition-colors">{c}</span>
            ))}
          </div>
          <div className="h-px mb-6" style={{ background: "linear-gradient(90deg,transparent,rgba(220,38,38,0.3),transparent)" }} />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-700">
            <div>© 2026 Elon Musk's World — All rights reserved.</div>
            <div className="flex gap-6">
              <span className="hover:text-gray-400 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-gray-400 cursor-pointer transition-colors">Terms of Service</span>
              <a href={WHATSAPP} className="hover:text-green-400 transition-colors">Contact on WhatsApp</a>
            </div>
          </div>
        </div>
      </footer>

      <ScrollToTop />

      {/* ── Floating WhatsApp sticky button ── */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp"
        className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-1 group"
        style={{ filter: "drop-shadow(0 0 20px rgba(34,197,94,0.6))" }}
      >
        <div
          className="relative flex items-center justify-center w-16 h-16 rounded-full transition-transform group-hover:scale-110"
          style={{ background: "linear-gradient(135deg, #16a34a, #15803d)", boxShadow: "0 0 30px rgba(34,197,94,0.5)" }}
        >
          {/* Ripple ring */}
          <span
            className="absolute inset-0 rounded-full"
            style={{
              border: "2px solid rgba(34,197,94,0.6)",
              animation: "ripple 2s ease-out infinite",
            }}
          />
          <SiWhatsapp className="text-white text-3xl relative z-10" />
        </div>
        <div
          className="text-white text-xs font-black px-2 py-1 rounded-full text-center leading-tight"
          style={{ background: "rgba(22,163,74,0.9)", backdropFilter: "blur(8px)", boxShadow: "0 2px 12px rgba(34,197,94,0.4)" }}
        >
          Instant Reply
        </div>
      </a>
    </div>
  );
}
