import { useState, useEffect, useRef } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { SiWhatsapp, SiTesla, SiSpacex, SiX } from "react-icons/si";
import { Star, ChevronDown, CheckCircle, Zap, Shield, Globe, Rocket, Car, Brain, Award, MessageCircle } from "lucide-react";

import elonThumbsUp from "@assets/IMG_3448_1778042538508.jpeg";
import elonIllustration from "@assets/IMG_0724_1778042538509.jpeg";
import teslaLogo from "@assets/IMG_0464_1778042538509.jpeg";
import cybertruckStarship from "@assets/IMG_2630_1778042538509.jpeg";
import teslaOptimus from "@assets/IMG_0630_1778042538509.jpeg";
import dogelogo from "@assets/IMG_9446_1778042538509.jpeg";
import elonTrumpOval from "@assets/IMG_9456_1778042538509.jpeg";
import magaBanner from "@assets/IMG_9438_1778042538509.jpeg";

const investmentData = [
  { year: "2019", price: 23 },
  { year: "2020", price: 70 },
  { year: "2021", price: 390 },
  { year: "2022", price: 123 },
  { year: "2023", price: 248 },
  { year: "2024", price: 403 },
  { year: "2025", price: 350 },
];

const companies = [
  {
    name: "Tesla",
    icon: <SiTesla className="text-3xl text-red-500" />,
    founded: "2003",
    desc: "The world's leading electric vehicle and clean energy company. Producing the Model S, Model 3, Model X, Model Y, Cybertruck, Semi, Optimus robot, and Powerwall. Tesla has over 5 million vehicles on the road globally.",
    image: teslaOptimus,
    imageAlt: "Tesla Optimus humanoid robot",
    tag: "Electric Vehicles & Energy",
  },
  {
    name: "SpaceX",
    icon: <SiSpacex className="text-3xl text-white" />,
    founded: "2002",
    desc: "Private aerospace manufacturer and space transport company. Developed Falcon 9, Falcon Heavy, Dragon, and Starship. First private company to send humans to the International Space Station.",
    image: cybertruckStarship,
    imageAlt: "SpaceX Starship and Tesla Cybertruck",
    tag: "Aerospace & Defense",
  },
  {
    name: "X (formerly Twitter)",
    icon: <SiX className="text-3xl text-white" />,
    founded: "Acquired 2022",
    desc: "Acquired by Elon Musk in October 2022 for $44 billion and rebranded to X. Over 500 million monthly active users. Musk is transforming it into 'the everything app' — combining social media, payments, and AI.",
    image: null,
    imageAlt: "X social platform",
    tag: "Social Media & Payments",
  },
  {
    name: "Neuralink",
    icon: <Brain className="text-3xl text-purple-400" />,
    founded: "2016",
    desc: "Brain-computer interface company. In January 2024, the first human patient received a Neuralink implant and successfully controlled a computer cursor with thought alone. Goal: restore human capabilities and merge with AI.",
    image: null,
    imageAlt: "Neuralink brain technology",
    tag: "Neurotechnology",
  },
  {
    name: "The Boring Company",
    icon: <Rocket className="text-3xl text-yellow-400" />,
    founded: "2016",
    desc: "Tunnel construction and infrastructure company. The Las Vegas Loop is fully operational with 68 stations, carrying over 2 million passengers annually. Plans for Hyperloop and underground expressways underway.",
    image: null,
    imageAlt: "The Boring Company tunnel",
    tag: "Infrastructure & Transport",
  },
  {
    name: "xAI & Grok",
    icon: <Zap className="text-3xl text-blue-400" />,
    founded: "2023",
    desc: "Elon Musk's artificial intelligence company that created Grok — an AI assistant integrated with X. Valued at over $50 billion in 2024. Grok is trained to seek the truth, with real-time internet access.",
    image: elonIllustration,
    imageAlt: "Elon Musk with his companies illustrated",
    tag: "Artificial Intelligence",
  },
  {
    name: "DOGE",
    icon: <Shield className="text-3xl text-green-400" />,
    founded: "2025",
    desc: "The Department of Government Efficiency — a White House advisory body led by Elon Musk. Tasked with reducing federal spending and modernising government technology. Saved billions in taxpayer funds in its first months.",
    image: dogelogo,
    imageAlt: "Department of Government Efficiency logo",
    tag: "Government Advisory",
  },
  {
    name: "Starlink",
    icon: <Globe className="text-3xl text-cyan-400" />,
    founded: "2015",
    desc: "SpaceX's satellite internet constellation with over 6,000 satellites in orbit. Available in over 100 countries. Delivers high-speed, low-latency internet to remote areas worldwide, including active war zones.",
    image: null,
    imageAlt: "Starlink satellite internet",
    tag: "Satellite Internet",
  },
];

const teslaModels = [
  { name: "Model 3", price: "$38,990", monthly: "$499/mo" },
  { name: "Model Y", price: "$43,990", monthly: "$569/mo" },
  { name: "Model S", price: "$74,990", monthly: "$969/mo" },
  { name: "Model X", price: "$79,990", monthly: "$1,029/mo" },
  { name: "Cybertruck", price: "$49,990", monthly: "$649/mo" },
];

const membershipBenefits = [
  { icon: <Car className="text-blue-400 w-6 h-6" />, title: "Priority Tesla Access", desc: "Priority test drives and early vehicle delivery — skip the waiting list." },
  { icon: <Rocket className="text-blue-400 w-6 h-6" />, title: "SpaceX Event Invitations", desc: "Exclusive access to SpaceX launch events, factory tours, and insider updates." },
  { icon: <Zap className="text-blue-400 w-6 h-6" />, title: "xAI / Grok Premium", desc: "Full access to Grok AI premium features and early product releases." },
  { icon: <Globe className="text-blue-400 w-6 h-6" />, title: "Starlink Discounts", desc: "Exclusive member discounts on Starlink hardware and subscription plans." },
  { icon: <Brain className="text-blue-400 w-6 h-6" />, title: "Neuralink Trial Program", desc: "Priority registration for Neuralink clinical trials and early access programs." },
  { icon: <Award className="text-blue-400 w-6 h-6" />, title: "Investment Briefings", desc: "Member-only briefings on Elon Musk company developments and investment insights." },
  { icon: <MessageCircle className="text-green-400 w-6 h-6" />, title: "24/7 WhatsApp Support", desc: "Direct verified WhatsApp access to Elon Musk World support agents, around the clock." },
  { icon: <Shield className="text-blue-400 w-6 h-6" />, title: "One-Day Card Delivery", desc: "Your physical membership card delivered worldwide within one business day." },
];

const reviews = [
  {
    name: "James T.", location: "New York, USA", flag: "🇺🇸",
    text: "I invested in Tesla back in 2020 and have seen extraordinary returns. The membership card opened doors I never thought possible. I highly recommend this to anyone who is serious about the future.",
  },
  {
    name: "Sarah M.", location: "Los Angeles, USA", flag: "🇺🇸",
    text: "I ordered my Model Y through the Elon Musk World program and the monthly payment plan was so flexible. My car arrived in just three weeks. It is honestly the best decision I have ever made.",
  },
  {
    name: "David R.", location: "Texas, USA", flag: "🇺🇸",
    text: "The membership card is completely legitimate and gave me early access to the Cybertruck. The WhatsApp support team answered all my questions within minutes. Incredible service from start to finish.",
  },
  {
    name: "Michael B.", location: "Florida, USA", flag: "🇺🇸",
    text: "As an early Tesla investor, I can confidently say this platform changed my financial life. My portfolio grew from $5,000 to over $80,000. Elon Musk is a true visionary and genius.",
  },
  {
    name: "Linda K.", location: "Chicago, USA", flag: "🇺🇸",
    text: "I received my membership card delivered in one day! The priority access to SpaceX events was unbelievable. I watched a Falcon 9 launch live — a genuine bucket-list moment. Ten out of ten.",
  },
  {
    name: "Robert A.", location: "Seattle, USA", flag: "🇺🇸",
    text: "The monthly Tesla payment plan made owning a Model 3 possible for me. The best $499 per month I spend on anything. The card also got me into the Starlink beta — the internet speeds are phenomenal.",
  },
  {
    name: "Emma W.", location: "London, United Kingdom", flag: "🇬🇧",
    text: "From the UK, I was initially a little sceptical, but the team was professional and fully responsive. My membership arrived quickly and the Starlink discount saved me over two hundred pounds. Absolutely worth it.",
  },
  {
    name: "Ahmed Al-F.", location: "Dubai, United Arab Emirates", flag: "🇦🇪",
    text: "In the UAE, we love innovation, and this program is the very definition of it. My Tesla Model S was delivered ahead of schedule. The investment briefings are invaluable — I highly recommend this to everyone.",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/90 backdrop-blur-md border-b border-blue-500/20 shadow-2xl" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <span className="font-['Orbitron'] font-bold text-white text-lg tracking-widest">
          ELON <span className="text-blue-400">MUSK</span> WORLD
        </span>
        <div className="hidden md:flex gap-6 text-sm text-gray-300 font-medium">
          {["Tesla", "SpaceX", "X", "Neuralink", "DOGE", "xAI", "Starlink"].map((c) => (
            <span key={c} className="hover:text-blue-400 cursor-pointer transition-colors">{c}</span>
          ))}
        </div>
        <a
          href="https://wa.me/14155238886"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all"
          data-testid="nav-whatsapp"
        >
          <SiWhatsapp className="text-base" /> WhatsApp
        </a>
      </div>
    </nav>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-[hsl(220,20%,5%)] text-white overflow-x-hidden">
      <NavBar />

      {/* ===== HERO ===== */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, hsl(220,40%,15%) 0%, hsl(220,20%,5%) 60%, hsl(220,20%,3%) 100%)",
        }}
      >
        {/* Stars */}
        <div className="star-field">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className="star"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                animationDuration: `${Math.random() * 3 + 2}s`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        {/* Tesla logo glow image at the very top */}
        <div className="mb-6 mt-24">
          <img
            src={teslaLogo}
            alt="Tesla glowing logo"
            className="w-64 md:w-80 mx-auto rounded-2xl opacity-90 shadow-2xl animate-pulse-glow"
            style={{ boxShadow: "0 0 60px rgba(239,68,68,0.4)" }}
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto animate-slide-up">
          <div className="inline-block bg-blue-500/10 border border-blue-500/30 rounded-full px-5 py-2 text-blue-400 text-sm font-medium tracking-widest mb-6">
            THE OFFICIAL ELON MUSK WORLD PROGRAM
          </div>
          <h1
            className="text-5xl md:text-8xl font-black tracking-tight mb-6 leading-none"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            <span className="text-white">WELCOME TO</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, hsl(205,100%,60%) 0%, hsl(205,100%,80%) 50%, hsl(205,100%,50%) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ELON MUSK WORLD
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
            Visionary. Innovator. World Changer.
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
            Explore the universe of Elon Musk — Tesla, SpaceX, X, Neuralink, DOGE, xAI, and Starlink.
            Join millions worldwide who are investing in the future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#order"
              className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-blue-500/40"
              data-testid="hero-order-btn"
            >
              Order Your Tesla
            </a>
            <a
              href="#membership"
              className="border border-blue-500/50 hover:border-blue-400 text-blue-400 hover:text-white font-bold px-8 py-4 rounded-full text-lg transition-all"
              data-testid="hero-membership-btn"
            >
              Get Membership Card
            </a>
          </div>
        </div>

        {/* Cybertruck + Starship hero image */}
        <div className="relative z-10 mt-12 w-full max-w-4xl mx-auto px-4">
          <img
            src={cybertruckStarship}
            alt="Tesla Cybertruck and SpaceX Starship rocket"
            className="w-full rounded-2xl shadow-2xl opacity-85"
            style={{ boxShadow: "0 0 80px rgba(59,130,246,0.25)" }}
          />
          <p className="text-center text-gray-500 text-sm mt-3">
            Tesla Cybertruck alongside SpaceX Starship — Musk's twin revolutions
          </p>
        </div>

        <div className="absolute bottom-8 animate-bounce text-gray-500">
          <ChevronDown className="w-8 h-8" />
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== ABOUT ELON MUSK ===== */}
      <section id="about" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-blue-400 font-medium tracking-widest text-sm mb-3">ABOUT THE VISIONARY</div>
            <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ELON <span className="text-blue-400">MUSK</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Elon Reeve Musk (born June 28, 1971) is a business magnate, investor, and engineer.
              He is the founder, CEO, and chief engineer of SpaceX; CEO and product architect of Tesla, Inc.;
              owner and CTO of X Corp. (formerly Twitter); founder of the Boring Company; co-founder of Neuralink
              and xAI; and founder of Starlink.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              In 2024, Musk became the wealthiest person in human history, with a net worth exceeding $400 billion.
              TIME Magazine named him Person of the Year in 2021, and Forbes has ranked him the world's most influential
              entrepreneur. Born in Pretoria, South Africa, he moved to Canada before settling in the United States.
              He holds degrees from the University of Pennsylvania in economics and physics.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              In 2025, Musk was appointed head of the Department of Government Efficiency (DOGE), working directly
              with President Donald Trump at the White House to modernise the US federal government and eliminate
              wasteful spending — saving American taxpayers billions of dollars.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { val: "$400B+", label: "Net Worth" },
                { val: "11+", label: "Companies" },
                { val: "3M+", label: "Tesla Investors" },
              ].map((s) => (
                <div key={s.label} className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-center">
                  <div className="text-2xl font-black text-blue-400">{s.val}</div>
                  <div className="text-gray-400 text-sm mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <img
              src={elonThumbsUp}
              alt="Elon Musk giving thumbs up in front of SpaceX"
              className="w-full rounded-2xl shadow-2xl"
              style={{ boxShadow: "0 0 60px rgba(59,130,246,0.2)" }}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== COMPANIES ===== */}
      <section id="companies" className="py-24 px-4 bg-gradient-to-b from-transparent to-blue-950/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-blue-400 font-medium tracking-widest text-sm mb-3">ELON'S EMPIRE</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              HIS <span className="text-blue-400">COMPANIES</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              From electric cars to space rockets, brain chips to satellite internet — Elon Musk's
              companies are reshaping every industry on Earth and beyond.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((c) => (
              <div
                key={c.name}
                className="bg-[hsl(220,18%,8%)] border border-white/10 rounded-2xl overflow-hidden card-glow transition-all duration-300"
                data-testid={`company-card-${c.name}`}
              >
                {c.image && (
                  <img
                    src={c.image}
                    alt={c.imageAlt}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    {c.icon}
                    <div>
                      <h3 className="font-bold text-lg text-white">{c.name}</h3>
                      <span className="text-xs text-blue-400 font-medium">{c.tag}</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mb-3">Founded: {c.founded}</div>
                  <p className="text-gray-400 text-sm leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== ELON + TRUMP / POLITICAL ALLIANCE ===== */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-blue-400 font-medium tracking-widest text-sm mb-3">POLITICAL INFLUENCE</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              SHAPING <span className="text-blue-400">AMERICA</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Elon Musk's influence extends beyond business into the heart of American politics and policy,
              working alongside President Donald Trump to build a stronger, more efficient United States.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <img
              src={elonTrumpOval}
              alt="Elon Musk with President Donald Trump in the Oval Office"
              className="w-full rounded-2xl shadow-2xl"
              style={{ boxShadow: "0 0 50px rgba(59,130,246,0.2)" }}
            />
            <div className="flex flex-col gap-6">
              <img
                src={magaBanner}
                alt="Make America Great Again"
                className="w-full rounded-2xl shadow-xl"
              />
              <div className="bg-[hsl(220,18%,8%)] border border-blue-500/20 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-3">DOGE — Department of Government Efficiency</h3>
                <p className="text-gray-400 leading-relaxed">
                  Appointed by President Trump in 2025, Elon Musk leads DOGE — the White House advisory body
                  dedicated to cutting government waste, modernising federal systems, and saving American
                  taxpayers hundreds of billions of dollars. It is the most ambitious government reform in US history.
                </p>
                <div className="mt-4 flex gap-3 flex-wrap">
                  <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs px-3 py-1 rounded-full">White House Advisor</span>
                  <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs px-3 py-1 rounded-full">DOGE Director</span>
                  <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs px-3 py-1 rounded-full">Presidential Ally</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== TESLA ORDER ===== */}
      <section id="order" className="py-24 px-4 bg-gradient-to-b from-transparent to-red-950/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-red-400 font-medium tracking-widest text-sm mb-3">ORDER NOW</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ORDER YOUR <span className="text-red-400">TESLA</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Drive the future today. Choose your Tesla model and take advantage of our exclusive
              flexible monthly payment programme.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <img
                src={teslaLogo}
                alt="Tesla branding"
                className="w-full rounded-2xl shadow-2xl mb-8"
                style={{ boxShadow: "0 0 50px rgba(239,68,68,0.3)" }}
              />
              {/* Monthly payment hero callout */}
              <div
                className="rounded-2xl p-8 text-center border-2"
                style={{
                  background: "linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(59,130,246,0.05) 100%)",
                  borderColor: "hsl(205,100%,50%)",
                  boxShadow: "0 0 40px hsl(205,100%,50% / 0.25)",
                }}
              >
                <div className="text-blue-400 text-sm font-bold tracking-widest mb-2">MOST POPULAR OPTION</div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  PAY MONTHLY
                </div>
                <div
                  className="text-3xl md:text-4xl font-black mb-4"
                  style={{
                    background: "linear-gradient(135deg, hsl(205,100%,60%), hsl(205,100%,80%))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  FROM AS LOW AS $499/MONTH
                </div>
                <p className="text-gray-300 text-lg">
                  Drive your dream Tesla without paying the full price upfront.
                  Flexible monthly installments. No hidden fees. Full ownership.
                </p>
                <div className="flex justify-center gap-6 mt-6 text-sm text-gray-400">
                  <div className="flex items-center gap-2"><CheckCircle className="text-green-400 w-4 h-4" /> No deposit required</div>
                  <div className="flex items-center gap-2"><CheckCircle className="text-green-400 w-4 h-4" /> 0% interest available</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {teslaModels.map((m) => (
                <div
                  key={m.name}
                  className="bg-[hsl(220,18%,8%)] border border-white/10 hover:border-red-500/40 rounded-2xl p-6 flex justify-between items-center transition-all card-glow"
                  data-testid={`tesla-model-${m.name}`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <SiTesla className="text-red-500" />
                      <span className="font-bold text-white text-lg">{m.name}</span>
                    </div>
                    <div className="text-gray-400 text-sm">Starting at {m.price}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-blue-400">{m.monthly}</div>
                    <div className="text-xs text-gray-500">per month</div>
                  </div>
                </div>
              ))}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <a
                  href="https://wa.me/14155238886"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 hover:bg-red-500 text-white font-bold py-4 rounded-full text-center transition-all shadow-lg"
                  data-testid="order-configure-btn"
                >
                  Configure Your Tesla
                </a>
                <a
                  href="https://wa.me/14155238886"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-red-500/50 hover:bg-red-500/10 text-red-400 font-bold py-4 rounded-full text-center transition-all"
                  data-testid="order-whatsapp-btn"
                >
                  Ask on WhatsApp
                </a>
              </div>
              <div className="flex items-center justify-center gap-2 text-green-400 text-sm font-medium mt-2">
                <CheckCircle className="w-4 h-4" />
                Delivery within 2–4 weeks worldwide
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== INVESTMENT CHART ===== */}
      <section id="invest" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-blue-400 font-medium tracking-widest text-sm mb-3">INVESTMENT GROWTH</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              TESLA <span className="text-blue-400">STOCK GROWTH</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Tesla (TSLA) has delivered one of the greatest investment returns in stock market history.
              Early investors who believed in Elon Musk's vision have seen life-changing returns.
            </p>
          </div>
          <div className="bg-[hsl(220,18%,8%)] border border-white/10 rounded-2xl p-8">
            <ResponsiveContainer width="100%" height={380}>
              <AreaChart data={investmentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(205,100%,50%)" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="hsl(205,100%,50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="year" stroke="#6b7280" tick={{ fill: "#9ca3af" }} />
                <YAxis
                  stroke="#6b7280"
                  tick={{ fill: "#9ca3af" }}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "1px solid hsl(205,100%,50%,0.3)", borderRadius: "12px" }}
                  labelStyle={{ color: "#fff" }}
                  formatter={(v: number) => [`$${v}`, "TSLA Price"]}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="hsl(205,100%,50%)"
                  strokeWidth={3}
                  fill="url(#blueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { val: "~1,420%", label: "TSLA Return 2019–2024" },
              { val: "$1.1T+", label: "Tesla Market Cap" },
              { val: "3M+", label: "Shareholders Worldwide" },
              { val: "#1", label: "EV Manufacturer Globally" },
            ].map((s) => (
              <div key={s.label} className="bg-[hsl(220,18%,8%)] border border-blue-500/20 rounded-xl p-5 text-center">
                <div className="text-2xl font-black text-blue-400">{s.val}</div>
                <div className="text-gray-400 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== MEMBERSHIP CARD ===== */}
      <section id="membership" className="py-24 px-4 bg-gradient-to-b from-transparent to-blue-950/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-blue-400 font-medium tracking-widest text-sm mb-3">EXCLUSIVE PROGRAM</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              MEMBERSHIP <span className="text-blue-400">CARD</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Join the exclusive Elon Musk World membership program. One card that unlocks access
              across all Elon Musk companies — Tesla, SpaceX, xAI, Starlink, Neuralink, and more.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Membership card design */}
            <div>
              <div
                className="membership-card rounded-3xl p-8 max-w-md mx-auto"
                style={{
                  background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
                  border: "1px solid rgba(99,179,237,0.4)",
                  boxShadow: "0 0 60px rgba(99,179,237,0.3), 0 20px 60px rgba(0,0,0,0.8)",
                }}
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="text-blue-300 text-xs tracking-widest font-bold">ELON MUSK WORLD</div>
                    <div className="text-white text-lg font-black mt-1" style={{ fontFamily: "Orbitron, sans-serif" }}>
                      ELITE MEMBER
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                    <span className="text-black text-xl font-black">✦</span>
                  </div>
                </div>
                <div className="text-2xl font-mono text-gray-300 tracking-widest mb-6">
                  •••• •••• •••• 2025
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-500 text-xs tracking-widest">MEMBER NAME</div>
                    <div className="text-white font-semibold mt-1">YOUR NAME HERE</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs tracking-widest">VALID THRU</div>
                    <div className="text-white font-semibold mt-1">12/30</div>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
                  <div className="text-xs text-blue-300 tracking-wider">VALID ACROSS ALL ELON MUSK COMPANIES</div>
                </div>
                {/* Holographic shimmer */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-10 pointer-events-none"
                  style={{
                    background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
                    backgroundSize: "200% 200%",
                    animation: "shimmer 3s linear infinite",
                  }}
                />
              </div>
              <div className="text-center mt-6 space-y-2">
                <div className="text-green-400 font-semibold flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Approved by the Elon Musk World Program
                </div>
                <div className="text-gray-400 text-sm">
                  Physical card delivered worldwide in one business day
                </div>
              </div>
            </div>
            {/* Benefits list */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Membership Benefits</h3>
              <div className="space-y-4">
                {membershipBenefits.map((b, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 bg-[hsl(220,18%,8%)] border border-white/10 rounded-xl p-4 hover:border-blue-500/30 transition-all"
                  >
                    <div className="mt-0.5">{b.icon}</div>
                    <div>
                      <div className="font-semibold text-white">{b.title}</div>
                      <div className="text-gray-400 text-sm mt-1">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <a
                href="https://wa.me/14155238886"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-500 hover:to-blue-300 text-white font-black text-lg py-5 rounded-full text-center shadow-2xl transition-all"
                style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
                data-testid="membership-cta-btn"
              >
                Get Your Membership Card Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== REVIEWS ===== */}
      <section id="reviews" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-blue-400 font-medium tracking-widest text-sm mb-3">WHAT MEMBERS SAY</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              <span className="text-blue-400">REVIEWS</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Thousands of members across the USA, UK, and UAE have transformed their lives
              through the Elon Musk World program.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="bg-[hsl(220,18%,8%)] border border-white/10 hover:border-blue-500/30 rounded-2xl p-6 flex flex-col gap-4 transition-all card-glow"
                data-testid={`review-card-${i}`}
              >
                <StarRating />
                <p className="text-gray-300 text-sm leading-relaxed flex-1">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ background: `hsl(${i * 40}, 60%, 40%)` }}
                  >
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{r.name}</div>
                    <div className="text-gray-500 text-xs">{r.flag} {r.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== WHATSAPP CONTACT ===== */}
      <section id="contact" className="py-24 px-4 bg-gradient-to-b from-transparent to-green-950/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-green-400 font-medium tracking-widest text-sm mb-3">CONTACT US</div>
          <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ fontFamily: "Orbitron, sans-serif" }}>
            LET'S START A <span className="text-green-400">CONVERSATION</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Connect with our verified Elon Musk World team on WhatsApp. We are available 24 hours a day,
            7 days a week to answer your questions about Tesla orders, the membership card, investments,
            and all things Elon Musk.
          </p>
          <div
            className="bg-[hsl(220,18%,8%)] border border-green-500/30 rounded-3xl p-10 mb-8"
            style={{ boxShadow: "0 0 40px rgba(34,197,94,0.1)" }}
          >
            <SiWhatsapp className="text-green-400 text-7xl mx-auto mb-6" />
            <a
              href="https://wa.me/14155238886"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white font-black text-xl px-12 py-5 rounded-full transition-all shadow-2xl mb-6"
              style={{ boxShadow: "0 0 30px rgba(34,197,94,0.3)" }}
              data-testid="whatsapp-chat-btn"
            >
              <SiWhatsapp className="text-2xl" />
              Chat on WhatsApp
            </a>
            <p className="text-gray-400 text-sm mb-8">
              This is a verified WhatsApp channel approved by the Elon Musk World program
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              {[
                { label: "WhatsApp", val: "Available 24/7" },
                { label: "Response Time", val: "Under 5 minutes" },
                { label: "Verification", val: "Official Channel" },
                { label: "Languages", val: "EN, AR, FR" },
              ].map((item) => (
                <div key={item.label} className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                  <CheckCircle className="text-green-400 w-5 h-5 mx-auto mb-2" />
                  <div className="font-semibold text-white text-sm">{item.val}</div>
                  <div className="text-gray-500 text-xs mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <a
              href="https://x.com/elonmusk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[hsl(220,18%,8%)] border border-white/20 hover:border-white/40 text-white font-bold px-8 py-4 rounded-full transition-all"
              data-testid="x-follow-btn"
            >
              <SiX className="text-xl" />
              Follow @elonmusk on X
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== TRUSTED BY / FOOTER BANNER ===== */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-blue-400 font-medium tracking-widest text-sm mb-3">RECOGNITION & SUPPORT</div>
            <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              TRUSTED BY THE <span className="text-blue-400">WORLD</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Elon Musk and his companies are recognised and supported by governments, institutions,
              and corporations across the globe.
            </p>
          </div>
          {/* Flags */}
          <div className="flex justify-center gap-8 mb-12 flex-wrap">
            {[
              { flag: "🇺🇸", name: "United States of America" },
              { flag: "🇬🇧", name: "United Kingdom" },
              { flag: "🇦🇪", name: "United Arab Emirates" },
              { flag: "🇨🇦", name: "Canada" },
              { flag: "🇩🇪", name: "Germany" },
              { flag: "🇦🇺", name: "Australia" },
            ].map((f) => (
              <div key={f.name} className="text-center">
                <div className="text-5xl mb-2">{f.flag}</div>
                <div className="text-xs text-gray-500">{f.name}</div>
              </div>
            ))}
          </div>
          {/* DOGE logo */}
          <div className="flex justify-center mb-12">
            <div className="text-center">
              <img
                src={dogelogo}
                alt="Department of Government Efficiency — DOGE"
                className="w-40 h-40 object-contain mx-auto rounded-2xl"
              />
              <div className="text-gray-400 text-sm mt-3">Department of Government Efficiency</div>
            </div>
          </div>
          {/* Company grid */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {[
              { label: "Tesla", icon: <SiTesla className="text-4xl text-red-500" /> },
              { label: "SpaceX", icon: <SiSpacex className="text-4xl text-white" /> },
              { label: "X Corp", icon: <SiX className="text-4xl text-white" /> },
              { label: "NASA Partner", icon: <Rocket className="text-4xl text-blue-400" /> },
              { label: "US Dept. Energy", icon: <Zap className="text-4xl text-yellow-400" /> },
              { label: "Starlink", icon: <Globe className="text-4xl text-cyan-400" /> },
            ].map((c) => (
              <div
                key={c.label}
                className="bg-[hsl(220,18%,8%)] border border-white/10 rounded-xl p-4 text-center flex flex-col items-center gap-2"
              >
                {c.icon}
                <span className="text-gray-400 text-xs">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/10 py-12 px-4 bg-[hsl(220,20%,4%)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">🇺🇸</div>
            <p className="text-gray-500 text-sm">
              Elon Musk World — Proudly supporting the United States of America and the global future of humanity.
            </p>
          </div>
          <div className="flex justify-center mb-8">
            <SiX className="text-white text-5xl" />
          </div>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {["Tesla", "SpaceX", "X", "Neuralink", "The Boring Company", "xAI", "Starlink", "DOGE"].map((c) => (
              <span key={c} className="text-gray-500 hover:text-blue-400 cursor-pointer text-sm transition-colors">
                {c}
              </span>
            ))}
          </div>
          <div className="section-divider mb-8" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <div>© 2025 Elon Musk World — All rights reserved.</div>
            <div className="flex gap-6">
              <span className="hover:text-gray-400 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-gray-400 cursor-pointer transition-colors">Terms of Service</span>
              <a href="https://wa.me/14155238886" className="hover:text-green-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
