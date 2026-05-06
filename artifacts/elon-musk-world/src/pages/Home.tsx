import { useState, useEffect } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { SiWhatsapp, SiTesla, SiSpacex, SiX } from "react-icons/si";
import { Star, CheckCircle, Zap, Globe, Rocket, Brain, Award, MessageCircle, ChevronDown, Shield } from "lucide-react";

import elonThumbsUp from "@assets/IMG_3448_1778042538508.jpeg";
import elonIllustration from "@assets/IMG_0724_1778042538509.jpeg";
import teslaLogo from "@assets/IMG_0464_1778042538509.jpeg";
import cybertruckStarship from "@assets/IMG_2630_1778042538509.jpeg";
import teslaOptimus from "@assets/IMG_0630_1778042538509.jpeg";
import dogelogo from "@assets/IMG_9446_1778042538509.jpeg";
import elonTrumpOval from "@assets/IMG_9456_1778042538509.jpeg";
import magaBanner from "@assets/IMG_9438_1778042538509.jpeg";

const WHATSAPP = "https://wa.me/14155238886";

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

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

function WhatsAppButton({ label = "Chat with Us on WhatsApp — We Reply in Minutes" }: { label?: string }) {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-cta"
      className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-4 rounded-full text-base transition-all shadow-xl"
      style={{ boxShadow: "0 0 30px rgba(34,197,94,0.35)" }}
    >
      <SiWhatsapp className="text-2xl" />
      {label}
    </a>
  );
}

function SectionDivider() {
  return (
    <div className="w-full h-px my-2" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent)" }} />
  );
}

/* ── Live Dashboard Bar ── */
function LiveDashboard() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-2 text-xs font-mono"
      style={{ background: "rgba(10,10,20,0.95)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
    >
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.9)]" />
          <span className="text-green-400 font-bold tracking-widest">LIVE</span>
        </span>
        <span className="text-gray-500">|</span>
        <span className="text-gray-400">ELON MUSK WORLD — OFFICIAL PORTAL 2026</span>
      </div>
      <div className="hidden md:flex items-center gap-6 text-gray-400">
        <span>TSLA <span className="text-green-400 font-bold">$412.30 ▲</span></span>
        <span>SPACEX <span className="text-green-400 font-bold">PRIVATE ▲</span></span>
        <span>Members Online: <span className="text-blue-400 font-bold">14,382</span></span>
        <span className="text-gray-500">{time.toUTCString().slice(0, 25)}</span>
      </div>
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
        background: scrolled ? "rgba(5,5,15,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <span className="font-black text-white text-xl tracking-widest" style={{ fontFamily: "Orbitron, sans-serif" }}>
          ELON<span className="text-red-500"> MUSK</span> WORLD
        </span>
        <div className="hidden lg:flex gap-5 text-sm text-gray-300">
          {["About", "Tesla", "SpaceX", "Membership", "Neuralink", "Contact"].map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-red-400 transition-colors">{n}</a>
          ))}
        </div>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold transition-all">
          <SiWhatsapp /> WhatsApp 24/7
        </a>
      </div>
    </nav>
  );
}

/* ══════════════════════════════════════════════════════════════
   HOME PAGE
══════════════════════════════════════════════════════════════ */
export default function Home() {
  return (
    <div className="min-h-screen text-white overflow-x-hidden" style={{ background: "#070710", fontFamily: "'Inter', sans-serif" }}>
      <LiveDashboard />
      <NavBar />

      {/* ══ HERO ══ */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at 30% 20%, rgba(180,0,0,0.55) 0%, rgba(120,0,0,0.3) 30%, rgba(10,5,20,1) 70%)",
        }}
      >
        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 70 }).map((_, i) => (
            <div key={i} className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`, height: `${Math.random() * 3 + 1}px`,
                background: Math.random() > 0.5 ? "rgba(255,60,60,0.6)" : "rgba(255,255,255,0.3)",
                animation: `twinkle ${Math.random() * 4 + 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
        <style>{`
          @keyframes twinkle { 0%,100%{opacity:0.1;transform:scale(0.8)} 50%{opacity:1;transform:scale(1.3)} }
          @keyframes floatUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
          @keyframes shimmerCard { 0%{background-position:-200% center} 100%{background-position:200% center} }
        `}</style>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-red-900/40 border border-red-500/40 rounded-full px-5 py-2 text-red-300 text-sm font-semibold tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
            ESTABLISHED 2026 — THE WORLD'S PREMIER ELON MUSK PORTAL
          </div>

          <h1 className="text-6xl md:text-9xl font-black leading-none mb-6 tracking-tight" style={{ fontFamily: "Orbitron, sans-serif" }}>
            <span className="block text-white">ELON MUSK'S</span>
            <span className="block" style={{
              background: "linear-gradient(135deg, #ff3b3b 0%, #ff8a00 50%, #ff3b3b 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>WORLD</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 font-light mb-4 max-w-3xl mx-auto leading-relaxed">
            One man. One vision. Infinite possibilities. Welcome to the epicentre of human progress —
            where electric cars, space rockets, artificial intelligence, and government reform all
            converge under one extraordinary mind.
          </p>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Tesla. SpaceX. X Corp. Neuralink. xAI. DOGE. Starlink. The Boring Company.
            The future belongs to those bold enough to build it.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#tesla" className="bg-red-600 hover:bg-red-500 text-white font-black px-10 py-4 rounded-full text-lg transition-all"
              style={{ boxShadow: "0 0 30px rgba(220,38,38,0.5)" }}>
              Order Your Tesla
            </a>
            <a href="#membership" className="border-2 border-red-500/60 hover:border-red-400 text-red-300 hover:text-white font-black px-10 py-4 rounded-full text-lg transition-all">
              Get Membership Card
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 text-red-400 animate-bounce">
          <ChevronDown className="w-8 h-8" />
        </div>
      </section>

      <SectionDivider />

      {/* ══ WORLD INTRO ══ */}
      <section className="py-20 px-4 max-w-5xl mx-auto text-center">
        <div className="text-red-400 font-bold tracking-widest text-sm mb-4">THE VISION THAT CHANGED THE WORLD</div>
        <h2 className="text-4xl md:text-5xl font-black mb-8" style={{ fontFamily: "Orbitron, sans-serif" }}>
          WHY ELON MUSK <span className="text-red-400">MATTERS</span>
        </h2>
        <div className="space-y-5 text-gray-300 text-lg leading-relaxed text-left">
          <p>
            In an era where most people dream small, Elon Musk dreams of making humanity multiplanetary.
            He is not simply a billionaire building products — he is an architect of civilisations,
            a man who woke up one morning and decided that the course of the entire human race
            needed to change, and then went out and changed it. What you are about to explore
            on this page is not a story about wealth. It is a story about relentless ambition,
            breathtaking courage, and an unwavering belief that the impossible is merely a challenge
            waiting to be solved.
          </p>
          <p>
            Across eight transformative companies — Tesla, SpaceX, X Corp, Neuralink, xAI, Starlink,
            The Boring Company, and DOGE — Elon Musk is simultaneously reinventing transport, energy,
            space travel, communications, artificial intelligence, brain science, infrastructure,
            and the very machinery of government. No single human being in recorded history has
            built so much across so many industries at the same time. This is not a coincidence.
            This is the product of a singular, unstoppable mind.
          </p>
          <p>
            Millions of people around the world have already changed their lives by following
            Elon Musk's vision — whether by investing in Tesla when it was just a startup,
            ordering a Cybertruck on a monthly plan, joining the Elon Musk World membership program,
            or simply believing in a future powered by clean energy and human ingenuity.
            The question is not whether the future Elon Musk is building will arrive.
            The only question is whether you will be part of it.
          </p>
        </div>
        <div className="mt-10">
          <img src={elonIllustration} alt="Elon Musk and his companies illustrated"
            className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl"
            style={{ boxShadow: "0 0 60px rgba(220,38,38,0.2)" }} />
        </div>
      </section>

      <SectionDivider />

      {/* ══ ABOUT ELON MUSK ══ */}
      <section id="about" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(100,0,0,0.2) 0%, transparent 60%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-red-400 font-bold tracking-widest text-sm mb-3">THE MAN BEHIND THE MACHINES</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON <span className="text-red-400">REEVE MUSK</span>
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>
                Born on the 28th of June, 1971, in Pretoria, South Africa, Elon Reeve Musk grew up
                with an insatiable hunger for knowledge and a restlessness that small towns and conventional
                expectations could never satisfy. As a child, he taught himself computer programming,
                sold his first software game at the age of twelve, and spent his teenage years
                buried in books — consuming everything from physics and philosophy to science fiction
                and engineering manuals. Even then, it was clear that this was no ordinary young mind.
              </p>
              <p>
                He moved to Canada as a young man, then made his way to the United States —
                the country that would ultimately become the canvas upon which he would paint the
                most extraordinary business career in modern history. Armed with degrees in economics
                and physics from the University of Pennsylvania, Musk arrived in Silicon Valley during
                the first great internet boom. He co-founded Zip2 and sold it for $307 million.
                He co-founded X.com, which became PayPal, and walked away with $180 million when it
                was acquired by eBay. Most men would have stopped there and lived out their days in
                perfect comfort. Elon Musk invested everything into rockets and electric cars.
              </p>
              <p>
                Today, in 2026, Elon Musk stands as the wealthiest individual in human history,
                with a net worth exceeding $400 billion. He has been named TIME Person of the Year,
                featured on the cover of every major financial publication on earth, and is regarded
                by millions not merely as a businessman but as a force of nature — a man who,
                through sheer willpower and intellectual brilliance, has proven that the future
                is not something that happens to you. It is something you build.
              </p>
            </div>
            <div>
              <img src={elonThumbsUp} alt="Elon Musk — visionary entrepreneur"
                className="w-full rounded-2xl shadow-2xl"
                style={{ boxShadow: "0 0 60px rgba(220,38,38,0.25)" }} />
              <div className="grid grid-cols-3 gap-4 mt-6">
                {[
                  { val: "$400B+", label: "Net Worth 2026" },
                  { val: "8", label: "Active Companies" },
                  { val: "300M+", label: "Lives Impacted" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/5 border border-red-500/20 rounded-xl p-4 text-center">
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
                most consequential political and industrial alliances in American history. When
                Donald Trump returned to the White House in January 2025, he immediately called
                upon the one man he trusted most to help modernise and reform the bloated machinery
                of the federal government — Elon Musk.
              </p>
              <p>
                Appointed as the head of the Department of Government Efficiency — known to the
                world as DOGE — Musk brought the same relentless energy and zero-tolerance for
                waste that he applies to his businesses. Within months of taking the role, the
                DOGE initiative had identified and eliminated hundreds of billions of dollars
                in unnecessary federal spending, overhauled outdated government technology systems,
                and fundamentally changed how Washington operates. It was the most aggressive and
                successful government reform in the United States since the New Deal.
              </p>
              <p>
                Their relationship goes beyond policy. Trump has consistently called Musk "the
                greatest mind of his generation," while Musk has spoken passionately about his
                belief in American greatness and the need to restore the nation's competitive edge
                on the world stage. Together, they represent a new era of leadership — bold,
                unapologetic, results-driven, and absolutely committed to making America,
                and the world, a better place.
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <img src={elonTrumpOval} alt="Elon Musk and President Donald Trump in the Oval Office"
                className="w-full rounded-2xl shadow-2xl"
                style={{ boxShadow: "0 0 50px rgba(220,38,38,0.2)" }} />
              <img src={magaBanner} alt="Make America Great Again"
                className="w-full rounded-xl shadow-xl" />
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton label="Learn More — Contact Our Team on WhatsApp" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ INVESTMENT CHART ══ */}
      <section id="invest" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,30,80,0.4) 0%, transparent 60%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-blue-400 font-bold tracking-widest text-sm mb-3">FINANCIAL GROWTH</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              TESLA <span className="text-blue-400">INVESTMENT CHART</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
              Those who invested in Elon Musk's vision early have seen extraordinary, life-changing returns.
              The chart below tells the story of the greatest stock growth in modern automotive history —
              a journey from a small startup to a trillion-dollar empire.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-10">
            <ResponsiveContainer width="100%" height={400}>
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
                  contentStyle={{ background: "#0f172a", border: "1px solid rgba(59,130,246,0.4)", borderRadius: "12px" }}
                  labelStyle={{ color: "#fff", fontWeight: "bold" }}
                  formatter={(v: number) => [`$${v} per share`, "TSLA"]}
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
              <div key={s.label} className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-5 text-center">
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
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-14">
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>
                Founded in 2003, Tesla is more than a car company — it is the proof that sustainable
                energy and breathtaking performance can coexist in the same machine. Under Elon Musk's
                leadership since 2004, Tesla has grown from a small Silicon Valley startup into the
                world's most valuable automotive company, with over five million vehicles on the road
                and gigafactories operating across the United States, Europe, China, and beyond.
              </p>
              <p>
                Every Tesla vehicle is a rolling statement about the future. They charge overnight,
                accelerate faster than a Ferrari, update themselves over the air like a smartphone,
                and become more capable with every passing month through over-the-air software updates.
                Tesla's Autopilot and Full Self-Driving systems are the most advanced driver-assistance
                technologies available to the public, and the company's Optimus humanoid robot —
                unveiled to global astonishment — is set to change the nature of human labour forever.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <img src={teslaLogo} alt="Tesla brand" className="w-full rounded-2xl shadow-2xl"
                style={{ boxShadow: "0 0 40px rgba(220,38,38,0.3)" }} />
              <img src={teslaOptimus} alt="Tesla Optimus humanoid robot" className="w-full rounded-2xl shadow-xl" />
            </div>
          </div>

          {/* Car models */}
          <h3 className="text-2xl font-black text-white mb-6 text-center">Order Your Tesla — New &amp; Pre-Owned</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {[
              { name: "Model 3", year: "2026", type: "New", price: "$38,990", monthly: "$499/mo", desc: "The bestselling electric sedan. 358 miles range. 0–60 in 3.1 sec." },
              { name: "Model Y", year: "2026", type: "New", price: "$43,990", monthly: "$569/mo", desc: "America's favourite electric SUV. 330 miles range. Seats 7." },
              { name: "Model S", year: "2026", type: "New", price: "$74,990", monthly: "$969/mo", desc: "The flagship luxury sedan. 405 miles range. 0–60 in 2.1 sec." },
              { name: "Model X", year: "2026", type: "New", price: "$79,990", monthly: "$1,029/mo", desc: "Ultimate electric SUV. Falcon Wing doors. 351 miles range." },
              { name: "Cybertruck", year: "2026", type: "New", price: "$49,990", monthly: "$649/mo", desc: "The truck of the future. Stainless steel body. 500+ miles range." },
              { name: "Model 3 (Pre-Owned)", year: "2022", type: "Pre-Owned", price: "$24,990", monthly: "$329/mo", desc: "Certified pre-owned. Full warranty. Autopilot included." },
              { name: "Model Y (Pre-Owned)", year: "2023", type: "Pre-Owned", price: "$32,990", monthly: "$429/mo", desc: "Low mileage. Fully inspected. Panoramic roof." },
              { name: "Model S (Pre-Owned)", year: "2022", type: "Pre-Owned", price: "$52,990", monthly: "$689/mo", desc: "Long Range AWD. Premium interior. Full Self-Driving capable." },
              { name: "Roadster", year: "2026", type: "New", price: "$200,000", monthly: "$2,499/mo", desc: "The fastest production car ever made. 0–60 in 1.9 sec. 620 miles." },
            ].map((car) => (
              <div key={car.name} data-testid={`car-${car.name}`}
                className="bg-white/5 border border-white/10 hover:border-red-500/40 rounded-2xl p-5 transition-all group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <SiTesla className="text-red-500 text-lg" />
                      <span className="font-black text-white">{car.name}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${car.type === "New" ? "bg-green-600/30 text-green-400" : "bg-orange-600/30 text-orange-400"}`}>
                      {car.type} · {car.year}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-black">{car.price}</div>
                    <div className="text-red-400 font-black text-lg">{car.monthly}</div>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{car.desc}</p>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                  className="block text-center bg-red-700/40 hover:bg-red-600 border border-red-500/40 text-red-300 hover:text-white py-2 rounded-xl text-sm font-bold transition-all">
                  Order via WhatsApp
                </a>
              </div>
            ))}
          </div>

          {/* Monthly payment callout */}
          <div className="rounded-3xl p-8 md:p-12 text-center border-2 border-red-500/60 mb-10"
            style={{ background: "linear-gradient(135deg, rgba(180,0,0,0.2), rgba(100,0,0,0.1))", boxShadow: "0 0 50px rgba(220,38,38,0.2)" }}>
            <div className="text-red-400 font-bold tracking-widest text-sm mb-3">MOST POPULAR — FLEXIBLE OPTION</div>
            <div className="text-5xl md:text-6xl font-black text-white mb-3" style={{ fontFamily: "Orbitron, sans-serif" }}>
              PAY MONTHLY
            </div>
            <div className="text-3xl md:text-4xl font-black text-red-400 mb-5">FROM AS LOW AS $329 / MONTH</div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-6">
              Own your dream Tesla without paying the full price upfront. Our flexible monthly installment
              plan means you can drive the future today, from as little as $329 per month, with zero hidden
              fees and full ownership at the end of your plan. No deposit is required for qualified members.
            </p>
            <div className="flex flex-wrap justify-center gap-5 text-sm mb-8">
              {["No deposit required", "0% interest available for members", "Full ownership", "Global delivery in 2–4 weeks"].map((t) => (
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
              { name: "James T.", loc: "New York, USA", flag: "🇺🇸", text: "I ordered my Model Y through the monthly plan and it was the smoothest purchase experience of my life. The car arrived in three weeks and exceeded every expectation. The Autopilot is genuinely extraordinary.", rating: 5 },
              { name: "Sarah M.", loc: "Los Angeles, USA", flag: "🇺🇸", text: "Owning a Tesla Model 3 on the monthly payment scheme was the best financial decision I have ever made. I pay less per month than I used to spend on petrol, and the car is absolutely beautiful.", rating: 5 },
              { name: "David R.", loc: "Texas, USA", flag: "🇺🇸", text: "The Cybertruck is unlike anything I have ever driven. It turns heads everywhere. The WhatsApp team walked me through the entire ordering process in under an hour. World-class service.", rating: 5 },
              { name: "Michael B.", loc: "Florida, USA", flag: "🇺🇸", text: "I have owned four Teslas now through this programme. Each delivery has been seamless. The monthly plan freed up my capital for investments, and the cars are simply incredible machines.", rating: 5 },
              { name: "Linda K.", loc: "Chicago, USA", flag: "🇺🇸", text: "I was nervous about buying a car on a monthly plan but the team put every one of my concerns to rest immediately. My Model S arrived on time, perfectly prepared. I could not be happier.", rating: 5 },
              { name: "Robert A.", loc: "Seattle, USA", flag: "🇺🇸", text: "The Roadster reservation was worth every penny of the deposit. The monthly plan made it accessible to me. Elon Musk's team continues to raise the bar in every aspect of what a car can be.", rating: 5 },
              { name: "Kevin P.", loc: "Atlanta, USA", flag: "🇺🇸", text: "Five years ago I invested in Tesla stock through this platform and today I am driving the car those profits paid for. The full circle of the Elon Musk World experience is simply unmatched anywhere.", rating: 5 },
              { name: "Emma W.", loc: "London, United Kingdom", flag: "🇬🇧", text: "Ordering a Tesla from the UK through the Elon Musk World programme was completely straightforward. The team handled all the import logistics, and my Model Y arrived in perfect condition. Brilliant service.", rating: 5 },
              { name: "Oliver H.", loc: "Manchester, United Kingdom", flag: "🇬🇧", text: "As a UK customer I was not sure this would work, but the experience was flawless from the first WhatsApp message to delivery day. My Model 3 is the best car I have ever owned by a very wide margin.", rating: 5 },
              { name: "Nathan C.", loc: "Toronto, Canada", flag: "🇨🇦", text: "I ordered a Model X through the monthly plan from Canada. The Elon Musk World team arranged everything including Canadian delivery. The Falcon Wing doors alone are worth every single dollar.", rating: 5 },
            ].map((r, i) => (
              <div key={i} data-testid={`tesla-review-${i}`}
                className="bg-white/5 border border-white/10 hover:border-red-500/30 rounded-2xl p-5 flex flex-col gap-3 transition-all">
                <StarRating count={r.rating} />
                <p className="text-gray-300 text-sm leading-relaxed flex-1">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                    style={{ background: `hsl(${i * 36},60%,35%)` }}>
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
      <section id="membership" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 80% 30%, rgba(0,20,80,0.5) 0%, transparent 60%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-yellow-400 font-bold tracking-widest text-sm mb-3">EXCLUSIVE PROGRAM</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON MUSK WORLD <span className="text-yellow-400">MEMBERSHIP</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
              Choose your membership tier and unlock the full power of the Elon Musk ecosystem.
              Every tier grants access to all Elon Musk companies. The higher you go, the greater
              the benefits, the deeper the access, and the more extraordinary the experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              {
                tier: "STANDARD", price: "$500", period: "/ year", color: "#6b7280", glow: "rgba(107,114,128,0.25)",
                badge: "Entry Level",
                perks: [
                  "Membership card valid across all Elon Musk companies",
                  "Priority Tesla test drive registration",
                  "Quarterly investment briefing newsletter",
                  "10% discount on Starlink subscription",
                  "24/7 WhatsApp support access",
                  "One-day worldwide card delivery",
                ],
                review: { name: "James A.", loc: "New York, USA", flag: "🇺🇸", text: "The Standard card already got me a Tesla test drive appointment that would have taken months otherwise. Worth every cent of the $500 annual fee." },
              },
              {
                tier: "SILVER", price: "$1,200", period: "/ year", color: "#94a3b8", glow: "rgba(148,163,184,0.25)",
                badge: "Popular Choice",
                perks: [
                  "All Standard benefits included",
                  "20% Starlink hardware discount",
                  "Early Tesla vehicle delivery priority",
                  "Access to member-only xAI / Grok premium",
                  "SpaceX newsletter with insider updates",
                  "Dedicated WhatsApp relationship manager",
                ],
                review: { name: "Sarah K.", loc: "Houston, USA", flag: "🇺🇸", text: "The Silver tier gave me Grok premium access and a dedicated WhatsApp manager. I have never felt more supported in any programme I have joined. Phenomenal value." },
              },
              {
                tier: "GOLD", price: "$2,500", period: "/ year", color: "#f59e0b", glow: "rgba(245,158,11,0.3)",
                badge: "Best Value",
                perks: [
                  "All Silver benefits included",
                  "Invitation to Tesla Gigafactory tour",
                  "30% Starlink hardware discount",
                  "Annual Tesla service credit ($500)",
                  "Early access to new Tesla models before public launch",
                  "Quarterly investment briefings via live video call",
                ],
                review: { name: "Marcus D.", loc: "Miami, USA", flag: "🇺🇸", text: "The Gold card Gigafactory tour was the highlight of my year. Walking through the production line and seeing the robots assemble Cybertrucks live was breathtaking. Gold is where it starts to get real." },
              },
              {
                tier: "PLATINUM", price: "$5,000", period: "/ year", color: "#38bdf8", glow: "rgba(56,189,248,0.3)",
                badge: "Elite Access",
                perks: [
                  "All Gold benefits included",
                  "SpaceX launch event invitation (one per year)",
                  "Neuralink trial programme eligibility",
                  "Personal investment advisor — monthly 1-on-1 calls",
                  "Zero-fee Tesla vehicle transactions",
                  "Platinum-engraved physical card with holographic seal",
                ],
                review: { name: "Rachel P.", loc: "San Francisco, USA", flag: "🇺🇸", text: "I watched a Falcon 9 launch live from the VIP viewing area as a Platinum member. Tears were streaming down my face. This membership changed my life in ways I cannot put into words." },
              },
              {
                tier: "VIP", price: "$12,000", period: "/ year", color: "#a855f7", glow: "rgba(168,85,247,0.35)",
                badge: "Prestige",
                perks: [
                  "All Platinum benefits included",
                  "Priority Neuralink trial registration",
                  "VIP SpaceX facility access and briefing",
                  "Two Tesla free annual service packages",
                  "Personal concierge for all Elon Musk company queries",
                  "Annual meet-and-greet event with senior company executives",
                ],
                review: { name: "Anthony L.", loc: "Chicago, USA", flag: "🇺🇸", text: "The VIP concierge service is extraordinary. Whatever I need — a Tesla configuration change, a Starlink upgrade, a Neuralink appointment — my manager handles everything within the hour. This is how life should be." },
              },
              {
                tier: "VVIP", price: "$25,000", period: "/ year", color: "#f43f5e", glow: "rgba(244,63,94,0.4)",
                badge: "ULTIMATE TIER",
                perks: [
                  "All VIP benefits included",
                  "Annual private dinner with Elon Musk World executives",
                  "Tesla Roadster priority allocation",
                  "SpaceX Starship mission updates — direct briefings",
                  "Unlimited Starlink access across all properties",
                  "Lifetime membership option available at exclusive rate",
                  "Diamond-engraved card with 24-karat gold accents",
                ],
                review: { name: "William F.", loc: "Dallas, USA", flag: "🇺🇸", text: "The VVIP membership is not a membership — it is a lifestyle. My diamond card opens doors I did not even know existed. The private dinner was an evening I will spend the rest of my life telling stories about." },
              },
            ].map((m, idx) => (
              <div key={m.tier} data-testid={`membership-${m.tier}`}
                className={`relative rounded-3xl p-7 flex flex-col border transition-all ${idx === 5 ? "lg:col-span-3 lg:max-w-2xl lg:mx-auto" : ""}`}
                style={{
                  background: `linear-gradient(145deg, rgba(255,255,255,0.05), rgba(0,0,0,0.3))`,
                  borderColor: m.color + "60",
                  boxShadow: `0 0 40px ${m.glow}, 0 8px 32px rgba(0,0,0,0.6)`,
                }}>
                {idx === 2 && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-xs font-black px-4 py-1 rounded-full tracking-widest">
                    MOST POPULAR
                  </div>
                )}
                <div className="mb-5">
                  <div className="text-xs font-bold tracking-widest mb-1" style={{ color: m.color }}>{m.badge}</div>
                  <div className="text-2xl font-black text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>{m.tier}</div>
                  <div className="mt-2">
                    <span className="text-4xl font-black" style={{ color: m.color }}>{m.price}</span>
                    <span className="text-gray-500 text-sm ml-1">{m.period}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 flex-1 mb-6">
                  {m.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: m.color }} />
                      {p}
                    </li>
                  ))}
                </ul>
                {/* Mini review */}
                <div className="bg-black/30 rounded-xl p-4 mb-5 border border-white/5">
                  <StarRating />
                  <p className="text-gray-400 text-xs leading-relaxed mt-2 italic">"{m.review.text}"</p>
                  <div className="text-gray-500 text-xs mt-2 font-semibold">{m.review.flag} {m.review.name} · {m.review.loc}</div>
                </div>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                  className="block text-center font-black py-3.5 rounded-2xl text-white transition-all"
                  style={{ background: m.color, boxShadow: `0 4px 20px ${m.glow}` }}>
                  Get {m.tier} Membership
                </a>
              </div>
            ))}
          </div>

          {/* Membership card visual */}
          <div className="flex flex-col items-center gap-6 mb-10">
            <div className="relative w-full max-w-sm mx-auto rounded-3xl p-8 text-left"
              style={{
                background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
                border: "1px solid rgba(168,85,247,0.5)",
                boxShadow: "0 0 80px rgba(168,85,247,0.3), 0 20px 60px rgba(0,0,0,0.8)",
                animation: "floatUp 5s ease-in-out infinite",
              }}>
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="text-purple-300 text-xs tracking-widest font-bold">ELON MUSK WORLD</div>
                  <div className="text-white text-xl font-black mt-1" style={{ fontFamily: "Orbitron, sans-serif" }}>VVIP MEMBER</div>
                </div>
                <div className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #f6d365, #fda085)", boxShadow: "0 0 20px rgba(246,211,101,0.5)" }}>
                  <span className="text-black text-xl font-black">✦</span>
                </div>
              </div>
              <div className="text-2xl font-mono text-gray-300 tracking-widest mb-6">•••• •••• •••• 2026</div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-500 text-xs tracking-widest">MEMBER NAME</div>
                  <div className="text-white font-semibold mt-1">YOUR NAME HERE</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs tracking-widest">VALID THRU</div>
                  <div className="text-white font-semibold mt-1">12/31</div>
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-white/10 text-xs text-purple-300 tracking-wider">
                VALID ACROSS ALL ELON MUSK COMPANIES WORLDWIDE
              </div>
            </div>
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-green-400 font-semibold">
                <CheckCircle className="w-4 h-4" /> One-day worldwide delivery of your physical card
              </div>
              <div className="text-gray-500 text-sm">Valid across Tesla, SpaceX, xAI, Starlink, Neuralink and more</div>
            </div>
          </div>

          <div className="flex justify-center">
            <WhatsAppButton label="Join Now — Get Your Membership Card on WhatsApp" />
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
              <img src={cybertruckStarship} alt="SpaceX Starship and Tesla Cybertruck"
                className="w-full rounded-2xl shadow-2xl"
                style={{ boxShadow: "0 0 50px rgba(59,130,246,0.2)" }} />
            </div>
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>
                Founded in 2002, SpaceX represents perhaps the most audacious private enterprise
                in the history of human civilisation. When Elon Musk started the company, NASA
                was the only organisation that could send humans to space, and the idea of a
                private rocket company competing in that arena was treated as science fiction.
                Today, SpaceX is the most successful launch company on earth, having flown more
                orbital missions than any other organisation on the planet.
              </p>
              <p>
                SpaceX's Falcon 9 rocket was the first orbital-class rocket ever to successfully
                land and be reflown — fundamentally changing the economics of space travel.
                The Dragon spacecraft has carried astronauts to the International Space Station
                on multiple occasions. And Starship, the most powerful rocket ever built at
                over 33 Raptor engines, is designed to carry humans to the Moon and ultimately
                to Mars, making humanity a true multi-planetary species for the first time
                in the four-billion-year history of life on Earth.
              </p>
              <p>
                Membership card holders gain priority access to SpaceX launch events, facility
                tours at Starbase in Texas, and exclusive insider briefings that reveal the
                extraordinary scope of what Elon Musk's space programme is building. For Platinum,
                VIP, and VVIP members, live launch viewing experiences are arranged that most
                human beings will never have the privilege of witnessing.
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-black text-white mb-6 text-center">SpaceX Member Reviews</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: "Carlos M.", loc: "Los Angeles, USA", flag: "🇺🇸", text: "I attended a Falcon 9 launch at Cape Canaveral through my Platinum membership. The ground shook. The sky turned orange. Every single human being around me was weeping. It was the most powerful experience of my life.", rating: 5 },
              { name: "Amanda J.", loc: "Houston, USA", flag: "🇺🇸", text: "The SpaceX briefing I received as a Gold member was mind-blowing. Learning about the Mars mission timeline from people who are actually building it left me speechless. Elon Musk's team are not dreamers — they are doers.", rating: 5 },
              { name: "Brian T.", loc: "Seattle, USA", flag: "🇺🇸", text: "My VIP access to Starbase in Boca Chica was surreal. Standing next to Starship, the tallest rocket ever built, and understanding that this machine will carry humans to Mars — there are no words adequate enough.", rating: 5 },
              { name: "Patricia N.", loc: "New York, USA", flag: "🇺🇸", text: "The SpaceX insider newsletter I receive as a member is extraordinary. The level of detail about upcoming missions, technological breakthroughs, and future plans is something you cannot find anywhere else on earth.", rating: 5 },
              { name: "Steve H.", loc: "Florida, USA", flag: "🇺🇸", text: "I watched a Dragon capsule return from the ISS live from a boat off the Florida coast through my Platinum membership. Seeing it splash down was an experience I will cherish for the rest of my natural life.", rating: 5 },
              { name: "George L.", loc: "Texas, USA", flag: "🇺🇸", text: "The VIP launch event was beyond description. Elon Musk himself briefly greeted the VIP guests before the Starship test. I shook his hand. That moment alone was worth every dollar of my membership.", rating: 5 },
              { name: "Daniel W.", loc: "Chicago, USA", flag: "🇺🇸", text: "I invested in SpaceX indirectly through the portfolio guidance I received from my Gold membership briefing. The returns have been extraordinary. Elon Musk is simply operating at a level no one else on earth can match.", rating: 5 },
              { name: "Sophie R.", loc: "London, United Kingdom", flag: "🇬🇧", text: "I travelled from London to watch the Starship orbital test as a Platinum member. SpaceX organised VIP viewing with champagne and a commentary from an actual aerospace engineer. Absolutely unforgettable.", rating: 5 },
              { name: "James N.", loc: "Manchester, United Kingdom", flag: "🇬🇧", text: "The SpaceX updates I receive through my Gold membership have completely changed how I understand the future. Elon Musk is not just building rockets — he is writing the first chapters of a multi-planetary human story.", rating: 5 },
              { name: "Tyler B.", loc: "Toronto, Canada", flag: "🇨🇦", text: "As a Canadian member I was slightly worried about exclusions but everything was fully available to me. The SpaceX launch experience arranged through my Platinum membership was the trip of a lifetime. No exaggeration.", rating: 5 },
            ].map((r, i) => (
              <div key={i} data-testid={`spacex-review-${i}`}
                className="bg-white/5 border border-white/10 hover:border-blue-500/30 rounded-2xl p-5 flex flex-col gap-3 transition-all">
                <StarRating count={r.rating} />
                <p className="text-gray-300 text-sm leading-relaxed flex-1">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                    style={{ background: `hsl(${i * 36 + 200},60%,35%)` }}>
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
      <section id="neuralink" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(80,0,120,0.3) 0%, transparent 55%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-purple-400 font-bold tracking-widest text-sm mb-3">THE FUTURE OF THE HUMAN MIND</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              <Brain className="inline text-purple-400 mr-3" />
              <span className="text-purple-400">NEURALINK</span>
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-14">
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>
                Of all Elon Musk's ventures, Neuralink may be the one that most profoundly changes
                what it means to be human. Founded in 2016, the company is developing ultra-high
                bandwidth brain-machine interfaces — implantable chips that connect the human brain
                directly to computers, giving individuals extraordinary new capabilities and
                restoring functions lost through injury or disease.
              </p>
              <p>
                In January 2024, Neuralink achieved a historic milestone when the first human
                patient received an implant. Within weeks, that individual — a quadriplegic man
                who had lost all movement in his limbs — was controlling a computer cursor with
                pure thought alone, playing chess, and browsing the internet using only his mind.
                The scientific and medical community was astonished. The world paid attention
                in a way it rarely does for any single technological event.
              </p>
              <p>
                For members of the Elon Musk World program, Neuralink represents an extraordinary
                opportunity. Platinum members and above are eligible to register for the Neuralink
                clinical trial programme, placing them among the first human beings on earth to
                experience this technology. VIP and VVIP members receive personal briefings from
                Neuralink's research team on the company's progress and upcoming milestones.
                This is the frontier of human evolution, and membership places you at its very edge.
              </p>
            </div>
            <div className="bg-white/5 border border-purple-500/30 rounded-2xl p-8 space-y-5" style={{ boxShadow: "0 0 40px rgba(168,85,247,0.15)" }}>
              <div className="flex items-center gap-3 mb-4">
                <Brain className="text-purple-400 w-8 h-8" />
                <h3 className="text-xl font-black text-white">What Neuralink Makes Possible</h3>
              </div>
              {[
                "Restoring full motor function to paralysed patients through neural bridging technology",
                "Treating neurological conditions including depression, epilepsy, and Parkinson's disease",
                "Enabling direct thought-to-text communication at speeds exceeding physical typing",
                "Memory enhancement and cognitive augmentation for healthy individuals",
                "Direct brain-to-computer interfaces enabling symbiosis between human intelligence and AI",
              ].map((f) => (
                <div key={f} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                  <CheckCircle className="text-purple-400 w-4 h-4 flex-shrink-0 mt-0.5" />
                  {f}
                </div>
              ))}
              <div className="mt-6 p-4 bg-purple-900/20 rounded-xl border border-purple-500/20">
                <div className="text-purple-300 text-sm font-semibold mb-1">Platinum, VIP &amp; VVIP Members</div>
                <div className="text-gray-400 text-sm">Priority registration for Neuralink clinical trials is available exclusively through the Elon Musk World membership programme.</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <WhatsAppButton label="Enquire About Neuralink Access — WhatsApp Us" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ DOGE + X + xAI ══ */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-green-400 font-bold tracking-widest text-sm mb-3">MORE COMPANIES</div>
            <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
              THE FULL <span className="text-green-400">ECOSYSTEM</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-14">
            {/* DOGE */}
            <div className="bg-white/5 border border-green-500/30 rounded-2xl p-7" style={{ boxShadow: "0 0 30px rgba(34,197,94,0.1)" }}>
              <div className="flex items-center gap-4 mb-5">
                <img src={dogelogo} alt="DOGE — Department of Government Efficiency" className="w-20 h-20 object-contain rounded-xl" />
                <div>
                  <div className="text-green-400 text-xs font-bold tracking-widest mb-1">WHITE HOUSE ADVISORY</div>
                  <div className="text-xl font-black text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>DOGE</div>
                  <div className="text-gray-400 text-sm">Department of Government Efficiency</div>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Appointed by President Trump in early 2025, Elon Musk's Department of Government
                Efficiency has already saved the American taxpayer hundreds of billions of dollars
                by cutting redundant programmes, modernising federal technology infrastructure,
                and applying the same relentless efficiency philosophy that built Tesla and SpaceX
                to the machinery of the United States government. It is the most transformative
                federal reform effort in modern American history, and it is led by the world's
                most effective executive.
              </p>
            </div>
            {/* X + xAI */}
            <div className="flex flex-col gap-5">
              <div className="bg-white/5 border border-white/20 rounded-2xl p-7 flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <SiX className="text-white text-3xl" />
                  <div>
                    <div className="text-white font-black text-lg">X Corp — The Everything App</div>
                    <div className="text-gray-400 text-sm">Acquired October 2022 for $44 billion</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Rebranded from Twitter to X, Elon Musk's vision for the platform is nothing
                  less than the world's first true everything app — combining social media,
                  payments, video calling, news, and AI into a single platform used by over
                  500 million monthly active users. X is at the centre of global conversation.
                </p>
              </div>
              <div className="bg-white/5 border border-blue-500/30 rounded-2xl p-7 flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="text-blue-400 text-3xl" />
                  <div>
                    <div className="text-white font-black text-lg">xAI &amp; Grok</div>
                    <div className="text-gray-400 text-sm">Founded 2023 — Valued at $50B+</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  xAI is Elon Musk's answer to the question of whether artificial intelligence
                  will be built with truth as its north star. Grok — xAI's flagship AI model —
                  is integrated with X, has real-time internet access, and is explicitly designed
                  to be maximally curious and honest. Gold members and above enjoy full Grok
                  premium access as part of their membership.
                </p>
              </div>
            </div>
          </div>
          {/* Starlink */}
          <div className="bg-white/5 border border-cyan-500/30 rounded-2xl p-8 mb-8" style={{ boxShadow: "0 0 30px rgba(6,182,212,0.1)" }}>
            <div className="flex items-center gap-3 mb-5">
              <Globe className="text-cyan-400 w-8 h-8" />
              <div>
                <div className="text-white font-black text-xl">Starlink — The Internet from Space</div>
                <div className="text-gray-400 text-sm">6,000+ satellites · 100+ countries · 10M+ users</div>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Starlink has done what governments and technology giants declared impossible for decades —
              it has brought fast, reliable, low-latency broadband internet to virtually every corner
              of the earth, including the most remote regions of Africa, the Pacific, the Arctic,
              and active combat zones. With over six thousand satellites now in orbit and hundreds
              more launching every month, Starlink is the backbone of a connected, equal-access
              digital future. Members at every tier receive meaningful Starlink discounts, with
              VVIP members enjoying unlimited Starlink access across all their properties worldwide.
            </p>
          </div>
          <div className="flex justify-center">
            <WhatsAppButton label="Get Access to All Companies — WhatsApp 24/7" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ CONTACT / WHATSAPP ══ */}
      <section id="contact" className="py-20 px-4" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,60,20,0.3) 0%, transparent 60%)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-green-400 font-bold tracking-widest text-sm mb-3">REACH US INSTANTLY</div>
          <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ fontFamily: "Orbitron, sans-serif" }}>
            LET'S START A <span className="text-green-400">CONVERSATION</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Our verified Elon Musk World team is active on WhatsApp every hour of every day.
            Whether you are ordering a Tesla, joining the membership programme, asking about
            investment opportunities, or simply wanting to learn more — we are ready for you.
          </p>
          <div className="bg-white/5 border border-green-500/30 rounded-3xl p-10 mb-8" style={{ boxShadow: "0 0 50px rgba(34,197,94,0.1)" }}>
            <SiWhatsapp className="text-green-400 text-8xl mx-auto mb-6" />
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" data-testid="whatsapp-main"
              className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white font-black text-2xl px-14 py-6 rounded-full transition-all shadow-2xl mb-6"
              style={{ boxShadow: "0 0 40px rgba(34,197,94,0.35)" }}>
              <SiWhatsapp className="text-3xl" />
              Chat on WhatsApp Now
            </a>
            <p className="text-gray-500 text-sm mb-8">This is a verified WhatsApp channel — approved by the Elon Musk World programme</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              {[
                { label: "Availability", val: "24 Hours / 7 Days" },
                { label: "Response Time", val: "Under 5 Minutes" },
                { label: "Verification", val: "Official Channel" },
                { label: "Languages", val: "EN · AR · FR · ES" },
              ].map((item) => (
                <div key={item.label} className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                  <CheckCircle className="text-green-400 w-5 h-5 mx-auto mb-2" />
                  <div className="font-semibold text-white">{item.val}</div>
                  <div className="text-gray-500 text-xs mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="https://x.com/elonmusk" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/5 border border-white/20 hover:border-white/40 text-white font-bold px-7 py-3.5 rounded-full transition-all"
              data-testid="follow-x-btn">
              <SiX className="text-xl" /> Follow @elonmusk on X
            </a>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ MOTIVATIONAL QUOTE ══ */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-red-400 font-bold tracking-widest text-sm mb-8">WORDS TO LIVE BY</div>
          <blockquote className="text-3xl md:text-4xl font-black leading-tight text-white mb-6 italic" style={{ fontFamily: "Orbitron, sans-serif" }}>
            "When something is important enough, you do it even if the odds are not in your favour."
          </blockquote>
          <p className="text-red-400 font-bold text-lg">— Elon Musk</p>
          <div className="mt-6 space-y-3 text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            <p>
              "Persistence is very important. You should not give up unless you are forced to give up."
            </p>
            <p>
              "The first step is to establish that something is possible — then probability will occur."
            </p>
            <p>
              "I think it is possible for ordinary people to choose to be extraordinary."
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══ SUPPORTING COMPANIES ══ */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-gray-500 font-bold tracking-widest text-sm mb-4">RECOGNISED & SUPPORTED IN AMERICA</div>
          <h3 className="text-3xl font-black text-white mb-10" style={{ fontFamily: "Orbitron, sans-serif" }}>
            COMPANIES SUPPORTING <span className="text-red-400">ELON MUSK'S VISION</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-5 mb-10">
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
              <div key={c.name} className="bg-white/5 border border-white/10 hover:border-red-500/30 rounded-xl p-5 text-center flex flex-col items-center gap-2 w-28 transition-all">
                {c.icon}
                <span className="text-gray-400 text-xs leading-tight">{c.name}</span>
              </div>
            ))}
          </div>
          {/* USA ONLY */}
          <div className="flex flex-col items-center gap-3">
            <div className="text-7xl">🇺🇸</div>
            <p className="text-gray-500 font-semibold text-base">
              Proudly operating in partnership with the United States of America
            </p>
            <p className="text-gray-600 text-sm max-w-xl mx-auto">
              Elon Musk's companies are headquartered in the USA, employ hundreds of thousands of American
              workers, and are committed to maintaining America's technological leadership for generations to come.
            </p>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="border-t py-12 px-4" style={{ borderColor: "rgba(255,255,255,0.06)", background: "#040408" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center mb-6">
            <SiX className="text-white text-5xl" />
          </div>
          <div className="text-center mb-6">
            <span className="font-black text-white text-2xl tracking-widest" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON<span className="text-red-500"> MUSK</span> WORLD
            </span>
            <p className="text-gray-600 text-sm mt-2">The World's Premier Elon Musk Portal · Established 2026</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mb-6 text-sm text-gray-600">
            {["Tesla", "SpaceX", "X Corp", "Neuralink", "DOGE", "xAI", "Starlink", "The Boring Company"].map((c) => (
              <span key={c} className="hover:text-red-400 cursor-pointer transition-colors">{c}</span>
            ))}
          </div>
          <div className="h-px mb-6" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)" }} />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-700">
            <div>© 2026 Elon Musk World — All rights reserved.</div>
            <div className="flex gap-6">
              <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
              <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
              <a href={WHATSAPP} className="hover:text-green-400 transition-colors">Contact on WhatsApp</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
