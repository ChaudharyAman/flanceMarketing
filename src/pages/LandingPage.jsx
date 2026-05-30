import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  CircleDollarSign,
  FileText,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Phone,
  ReceiptIndianRupee,
  Repeat,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "GST Invoicing",
    text: "Create GST invoices, track payments, export PDFs, and keep HSN/SAC details ready.",
  },
  {
    icon: Users,
    title: "Payroll Engine",
    text: "Run salaries, payslips, employee records, PF, ESI, TDS, and payroll reports.",
  },
  {
    icon: BarChart3,
    title: "Financial Reports",
    text: "Live P&L, balance sheet, cash flow, revenue, GST, and TDS summaries.",
  },
  {
    icon: Calculator,
    title: "Tax Dashboard",
    text: "Prepare GST filing data and TDS calculations without separate spreadsheets.",
  },
  {
    icon: Building2,
    title: "Purchase Orders",
    text: "Manage vendors, purchase orders, deliveries, and vendor invoice matching.",
  },
  {
    icon: Target,
    title: "Budget Tracking",
    text: "Set budgets by category and compare actual spend against planned limits.",
  },
  {
    icon: Repeat,
    title: "Recurring Transactions",
    text: "Schedule repeating income and expenses so routine entries stay current.",
  },
  {
    icon: Bot,
    title: "AI Invoice Parser",
    text: "Upload PDF invoices and extract vendors, line items, GST, totals, and dates.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Project Finance",
    text: "Track project revenue, cost, invoices, collections, and profitability.",
  },
];

const reports = [
  ["GST Report", "GSTR-ready tax summaries"],
  ["TDS Summary", "Deductee-wise calculations"],
  ["Revenue Report", "Client and month trends"],
  ["P&L Statement", "Income and expense view"],
  ["Balance Sheet", "Assets and liabilities"],
  ["Cash Flow", "Inflow and outflow planning"],
];

const faqs = [
  [
    "Is Flance compliant with Indian GST regulations?",
    "Yes. Flance supports GST-ready invoices, GSTIN, HSN/SAC codes, GST rates, and filing-prep reports for Indian workflows.",
  ],
  [
    "Can I export data to Excel or PDF?",
    "Yes. Invoices, purchase orders, payslips, reports, and statements can be exported for clients, auditors, and accountants.",
  ],
  [
    "How does the AI invoice parser work?",
    "Upload a PDF invoice and Flance extracts vendor details, dates, line items, GST amounts, and totals for quick review.",
  ],
  [
    "Is there a free plan?",
    "Yes. The free plan includes limited invoices, basic expense tracking, one user, core reports, and email support.",
  ],
  [
    "How secure is my financial data?",
    "Flance is designed around authenticated access, controlled workflows, encrypted transfer, and secure payment handling through Razorpay.",
  ],
  [
    "Can I manage payroll for contract employees?",
    "Yes. You can manage employee and contractor payouts, salary structures, deductions, payslips, PF, ESI, and TDS records.",
  ],
];

function FadeIn({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );

    const current = ref.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 650ms ease, transform 650ms ease",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Logo({ compact = false }) {
  return (
    <a href="/" className="flex items-center gap-2.5" aria-label="Flance home">
      <img src="/55.png" alt="Flance logo" className="h-8 w-auto object-contain rounded-lg" />
    </a>
  );
}

function DashboardMockup() {
  return (
    <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-[1.7rem] border border-[#dfe9dd] bg-white p-3 shadow-2xl shadow-[#bad8b5]/35">
      <div className="grid min-h-[430px] grid-cols-[86px_1fr] rounded-[1.25rem] bg-[#f7fbf4] max-md:grid-cols-1">
        <aside className="border-r border-[#e1eadf] bg-white p-4 max-md:hidden">
          <Logo compact />
          <div className="mt-8 space-y-2">
            {["Dashboard", "Invoices", "Payroll", "Reports", "Taxes", "Projects"].map((item, index) => (
              <div
                key={item}
                className={`h-8 rounded-lg px-2 py-2 text-[0.65rem] font-bold ${
                  index === 0 ? "bg-[#103f35] text-white" : "text-[#73837c]"
                }`}
              >
                {item.slice(0, 3)}
              </div>
            ))}
          </div>
        </aside>
        <div className="p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#8a9b94]">Overview</p>
              <h3 className="text-xl font-black text-[#073b31]">Business Finance</h3>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#486058] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#9df06e]" /> Live
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl bg-[#103f35] p-5 text-white">
              <p className="text-xs text-[#b6d1c9]">Revenue</p>
              <div className="mt-2 flex items-end justify-between gap-4">
                <p className="text-3xl font-black">₹4,82,000</p>
                <span className="rounded-full bg-[#b8f986] px-3 py-1 text-xs font-black text-[#073b31]">+18.4%</span>
              </div>
              <div className="mt-7 flex h-28 items-end gap-2">
                {[45, 62, 52, 78, 66, 88, 74, 100].map((height, index) => (
                  <span
                    key={`${height}-${index}`}
                    className="flex-1 rounded-t-md bg-[#b8f986]"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-xs font-bold text-[#8a9b94]">GST Due</p>
                <p className="mt-2 text-2xl font-black text-[#073b31]">₹38,400</p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-xs font-bold text-[#8a9b94]">Invoices</p>
                <p className="mt-2 text-2xl font-black text-[#073b31]">48</p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              ["Payroll", "₹42,800", "Net pay"],
              ["Expenses", "₹1,24,000", "This month"],
              ["Projects", "12", "Active"],
            ].map(([title, value, label]) => (
              <div key={title} className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-xs font-bold text-[#8a9b94]">{title}</p>
                <p className="mt-2 text-xl font-black text-[#073b31]">{value}</p>
                <p className="mt-1 text-xs text-[#8a9b94]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneCard() {
  return (
    <div className="rounded-[1.6rem] bg-white p-3 shadow-xl shadow-[#bdd9b8]/35">
      <div className="rounded-[1.25rem] bg-[#103f35] p-5 text-white">
        <div className="flex items-center justify-between">
          <Logo compact />
          <Sparkles size={18} className="text-[#b8f986]" />
        </div>
        <p className="mt-8 text-sm text-[#b6d1c9]">Ramesh Traders</p>
        <p className="mt-1 text-3xl font-black">₹21,240</p>
        <p className="mt-1 text-xs text-[#b6d1c9]">Invoice paid</p>
      </div>
      <div className="mt-3 rounded-[1.25rem] bg-[#eff8eb] p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-black text-[#073b31]">Daily Limit</p>
          <span className="text-xs font-bold text-[#6e8078]">12.5%</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-white">
          <span className="block h-2 w-2/3 rounded-full bg-[#103f35]" />
        </div>
      </div>
    </div>
  );
}

function PlanCard({ dark = false, title, price, children, cta }) {
  return (
    <article
      className={`rounded-[1.35rem] border p-6 ${
        dark ? "border-[#103f35] bg-[#103f35] text-white" : "border-[#dfe9dd] bg-white text-[#073b31]"
      }`}
    >
      <div className={`grid h-10 w-10 place-items-center rounded-lg ${dark ? "bg-white text-[#103f35]" : "bg-[#e9f8e3]"}`}>
        <ReceiptIndianRupee size={21} />
      </div>
      <h3 className="mt-5 text-xl font-black">{title}</h3>
      <p className={`mt-2 text-sm ${dark ? "text-[#c6d9d2]" : "text-[#6e8078]"}`}>For growing Indian businesses.</p>
      <p className="mt-6 text-4xl font-black">
        {price}
        <span className={`text-sm font-bold ${dark ? "text-[#c6d9d2]" : "text-[#6e8078]"}`}> /month</span>
      </p>
      <a
        href="/signup"
        className={`mt-6 block rounded-xl px-5 py-3 text-center text-sm font-black ${
          dark ? "bg-[#b8f986] text-[#073b31]" : "bg-[#b8f986] text-[#073b31]"
        }`}
      >
        {cta}
      </a>
      <div className={`mt-6 h-px ${dark ? "bg-white/15" : "bg-[#dfe9dd]"}`} />
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </article>
  );
}

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [billing, setBilling] = useState("monthly");
  const [openFaq, setOpenFaq] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const fontId = "flance-fonts";
    if (!document.getElementById(fontId)) {
      const link = document.createElement("link");
      link.id = fontId;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["home", "features", "reports", "pricing"];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const proPrice = billing === "monthly" ? "₹999" : "₹799";

  return (
    <div className="min-h-screen bg-[#dcefd6] font-['Inter'] text-[#073b31] antialiased">
      <style>{`
        html { scroll-behavior: smooth; font-size: 15px; }
        @media (max-width: 640px) { html { font-size: 14px; } }
        .soft-grid {
          background-image:
            radial-gradient(circle at 1px 1px, rgba(7, 59, 49, 0.06) 1px, transparent 0);
          background-size: 28px 28px;
        }
      `}</style>

      <div className="mx-auto max-w-[1480px] px-4 py-8 sm:px-6 lg:px-10">
        {/* Sticky Floating Navbar */}
        <header className={`sticky top-4 z-50 mx-auto w-full transition-all duration-300 flex flex-col ${
          isScrolled 
            ? "max-w-5xl rounded-[1.75rem] border border-[#dfe9dd]/60 bg-white/85 px-4 py-3 shadow-lg shadow-[#b8d5b2]/15 backdrop-blur-md" 
            : "max-w-7xl bg-transparent px-5 py-5"
        }`}>
          <div className="flex w-full items-center justify-between">
            <Logo />
            <nav className="hidden items-center gap-1.5 rounded-full bg-white/80 p-1 shadow-sm lg:flex border border-[#dfe9dd]/40">
              {[
                { name: "Home", id: "home" },
                { name: "Features", id: "features" },
                { name: "Reports", id: "reports" },
                { name: "Pricing", id: "pricing" },
              ].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-[#103f35] text-white shadow-sm"
                        : "text-[#5d7069] hover:bg-[#eef8ea] hover:text-[#073b31]"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            </nav>
            <a href="/signup" className="hidden rounded-full bg-[#b8f986] px-5 py-2.5 text-xs font-black text-[#073b31] transition hover:bg-[#a5e673] hover:scale-[1.02] active:scale-[0.98] lg:block">
              Contact Us
            </a>
            <button className="grid h-10 w-10 place-items-center rounded-full bg-white border border-[#dfe9dd]/40 shadow-sm lg:hidden transition hover:bg-[#f4faf2]" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {/* Mobile Menu with beautiful glassmorphism and slide-down transition */}
          <div className={`overflow-hidden transition-all duration-300 lg:hidden ${
            menuOpen ? "max-h-[380px] mt-4 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
          }`}>
            <div className="rounded-2xl border border-[#dfe9dd]/50 bg-white/95 p-3 shadow-inner">
              {[
                { name: "Home", id: "home" },
                { name: "Features", id: "features" },
                { name: "Reports", id: "reports" },
                { name: "Pricing", id: "pricing" },
              ].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition ${
                      isActive
                        ? "bg-[#eef8ea] text-[#073b31]"
                        : "text-[#5d7069] hover:bg-[#f4faf2]"
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.name}
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#b8f986]" />}
                  </a>
                );
              })}
              <div className="mt-3 border-t border-[#dfe9dd]/40 pt-3">
                <a
                  href="/signup"
                  className="block w-full rounded-xl bg-[#b8f986] px-4 py-3 text-center text-sm font-black text-[#073b31] transition hover:bg-[#a5e673]"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section id="home" className="soft-grid overflow-hidden rounded-[2rem] bg-gradient-to-b from-white via-[#fbfdf9] to-[#ecf8e8] shadow-2xl shadow-[#b8d5b2]/45">
          <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 text-center sm:px-8 lg:pt-16">
            <FadeIn>
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#dfe9dd] bg-white px-4 py-2 text-xs font-bold text-[#5d7069]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b8f986]" /> Flance / Indian Business Finance
              </div>
              <h1 className="mx-auto mt-7 max-w-4xl text-[clamp(2rem,4vw,3.75rem)] font-black leading-[1.02] tracking-[-0.04em]">
                Take Full Control Of Your Business Finances With Flance
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#6e8078]">
                Smart, secure, and scalable finance management for GST invoices, payroll, tax reports, projects, budgets, and AI invoice parsing.
              </p>
              <div className="mt-8 flex justify-center gap-3">
                <a href="/signup" className="rounded-full bg-[#b8f986] px-6 py-3 text-sm font-black text-[#073b31] shadow-lg shadow-[#b8f986]/40">
                  Get Started Free
                </a>
                <a href="#features" className="rounded-full bg-white px-6 py-3 text-sm font-black text-[#073b31] shadow-sm">
                  View Features
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={120} className="mt-12">
              <DashboardMockup />
            </FadeIn>
          </div>
        </section>

        <section className="rounded-b-[2rem] bg-white px-5 py-8 shadow-2xl shadow-[#b8d5b2]/30 sm:px-8">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 text-center text-[#7f918a] md:grid-cols-5">
            {["Razorpay", "GST Ready", "Payroll", "AI Parser", "Reports"].map((item) => (
              <div key={item} className="flex items-center justify-center gap-2 text-sm font-black">
                <ShieldCheck size={17} className="text-[#66807a]" /> {item}
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="mt-8 scroll-mt-24 rounded-[2rem] bg-white px-5 py-20 shadow-2xl shadow-[#b8d5b2]/35 sm:px-8">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold text-[#8a9b94]">Features</p>
            <h2 className="mt-3 text-4xl font-black leading-tight tracking-[-0.035em] md:text-5xl">
              Smarter Features To Manage And Grow Your Business
            </h2>
            <p className="mt-4 text-[#6e8078]">
              Everything you need in one platform to track, plan, automate, and optimize your Indian business finances.
            </p>
          </FadeIn>

          <div className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <FadeIn>
              <PhoneCard />
            </FadeIn>
            <div className="grid gap-4 md:grid-cols-2">
              {features.slice(0, 6).map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <FadeIn key={feature.title} delay={index * 70}>
                    <article className="flex h-full gap-4 rounded-2xl border border-[#e2ece0] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#b8d5b2]/25">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#b8f986] text-[#073b31]">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h3 className="font-black">{feature.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-[#6e8078]">{feature.text}</p>
                      </div>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        <section id="reports" className="mt-8 scroll-mt-24 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[2rem] bg-white px-5 py-16 shadow-2xl shadow-[#b8d5b2]/35 sm:px-8">
            <FadeIn className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold text-[#8a9b94]">Overview</p>
              <h2 className="mt-3 text-4xl font-black leading-tight tracking-[-0.035em]">
                Discover The Power Of Real-Time Financial Insights
              </h2>
              <p className="mt-4 text-[#6e8078]">Charts and reports that help you understand cash, tax, revenue, and profitability.</p>
            </FadeIn>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {reports.slice(0, 4).map(([title, text], index) => (
                <FadeIn key={title} delay={index * 90}>
                  <article className="rounded-2xl bg-[#f8fcf6] p-5">
                    <div className="h-32 rounded-xl bg-white p-4 shadow-sm">
                      <div className="flex h-full items-end gap-2">
                        {[50, 72, 42, 88, 64].map((height, barIndex) => (
                          <span
                            key={`${height}-${barIndex}`}
                            className="flex-1 rounded-t-md bg-[#103f35]"
                            style={{ height: `${height}%`, opacity: 0.55 + barIndex * 0.08 }}
                          />
                        ))}
                      </div>
                    </div>
                    <h3 className="mt-4 font-black">{title}</h3>
                    <p className="mt-2 text-sm text-[#6e8078]">{text}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-white px-5 py-16 shadow-2xl shadow-[#b8d5b2]/35 sm:px-8">
            <FadeIn className="text-center">
              <p className="text-xs font-bold text-[#8a9b94]">Our Value</p>
              <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.035em]">What Sets Flance Apart</h2>
            </FadeIn>
            <div className="mt-8 space-y-4">
              {[
                [Landmark, "Built For Indian Compliance", "GST, TDS, PF, ESI, HSN/SAC, and Indian business workflows."],
                [Sparkles, "Clarity First", "Simple screens that turn dense finance work into clear action."],
                [CircleDollarSign, "Data-Driven Decisions", "Live reports, budgets, and financial dashboards for faster planning."],
              ].map(([Icon, title, text], index) => (
                <FadeIn key={title} delay={index * 90}>
                  <article className={`rounded-2xl p-6 text-center ${index === 1 ? "bg-[#b8f986]" : "bg-[#eef8ea]"}`}>
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-[#073b31]">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-4 font-black">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#5d7069]">{text}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="mt-8 scroll-mt-24 rounded-[2rem] bg-white px-5 py-20 shadow-2xl shadow-[#b8d5b2]/35 sm:px-8">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold text-[#8a9b94]">Pricing</p>
            <h2 className="mt-3 text-4xl font-black leading-tight tracking-[-0.035em] md:text-5xl">Choose The Plan That Fits Your Business</h2>
            <p className="mt-4 text-[#6e8078]">Simple pricing for Indian businesses and growing teams.</p>
            <div className="mt-7 inline-flex rounded-lg bg-[#eff8eb] p-1">
              {["monthly", "yearly"].map((value) => (
                <button
                  key={value}
                  className={`rounded-md px-4 py-2 text-xs font-black capitalize ${billing === value ? "bg-[#b8f986]" : "text-[#6e8078]"}`}
                  onClick={() => setBilling(value)}
                >
                  {value}{value === "yearly" ? " - Save 20%" : ""}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-3">
            <FadeIn>
              <PlanCard title="Free Plan" price="₹0" cta="Try For Free">
                {["Limited invoices", "Basic expense tracking", "1 user", "Core reports", "Email support"].map((item) => (
                  <li key={item} className="flex gap-2 text-[#526760]"><Check size={17} className="text-[#103f35]" /> {item}</li>
                ))}
              </PlanCard>
            </FadeIn>
            <FadeIn delay={100}>
              <PlanCard title="Pro Plan" price={proPrice} cta="Upgrade to Pro" dark>
                {["Unlimited invoices", "Full payroll module", "GST + TDS reports", "AI invoice parsing", "Recurring transactions", "Budget tracking"].map((item) => (
                  <li key={item} className="flex gap-2 text-[#d8eee6]"><Check size={17} className="text-[#b8f986]" /> {item}</li>
                ))}
              </PlanCard>
            </FadeIn>
            <FadeIn delay={200}>
              <PlanCard title="Scale Plan" price="Talk" cta="Talk To Sales">
                {["Project finance", "Multiple users", "Custom branding", "Priority support", "Admin dashboard"].map((item) => (
                  <li key={item} className="flex gap-2 text-[#526760]"><Check size={17} className="text-[#103f35]" /> {item}</li>
                ))}
              </PlanCard>
            </FadeIn>
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] bg-gradient-to-b from-[#eff9ea] to-white px-5 py-20 shadow-2xl shadow-[#b8d5b2]/35 sm:px-8">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold text-[#8a9b94]">Testimonials</p>
            <h2 className="mt-3 text-4xl font-black leading-tight tracking-[-0.035em] md:text-5xl">Discover The Power Of Real-Time Financial Insights</h2>
            <p className="mt-4 text-[#6e8078]">Indian businesses using Flance to simplify finance operations.</p>
          </FadeIn>
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              ["VS", "Vikram S.", "Manufacturing SME", "Flance replaced 3 different tools for us. GST invoicing plus payroll in one place is a game changer."],
              ["PM", "Priya M.", "E-commerce Founder", "The AI invoice parser saves my accountant hours every week. Worth every rupee."],
              ["RA", "Rahul A.", "IT Consultant", "Finally a finance tool that actually understands Indian GST and TDS rules."],
            ].map(([initials, name, role, quote], index) => (
              <FadeIn key={name} delay={index * 90}>
                <article className="rounded-2xl bg-white p-6 shadow-sm">
                  <Logo compact />
                  <p className="mt-5 min-h-28 text-sm leading-6 text-[#526760]">{quote}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[#103f35] text-xs font-black text-white">{initials}</span>
                    <div>
                      <p className="text-sm font-black">{name}</p>
                      <p className="text-xs text-[#8a9b94]">{role}</p>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] bg-white px-5 py-16 shadow-2xl shadow-[#b8d5b2]/35 sm:px-8">
            <FadeIn>
              <p className="text-xs font-bold text-[#8a9b94]">Contact</p>
              <h2 className="mt-3 text-4xl font-black tracking-[-0.035em]">We're Here To Help</h2>
              <p className="mt-4 text-[#6e8078]">Reach out to the Flance team for sales, support, or onboarding help.</p>
            </FadeIn>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="space-y-4 text-sm text-[#526760]">
                <p className="flex gap-3"><Mail size={18} className="text-[#103f35]" /> lalit@resourcegateway.in</p>
                <p className="flex gap-3"><Phone size={18} className="text-[#103f35]" /> +91 98109 27437</p>
                <p className="flex gap-3"><MapPin size={18} className="text-[#103f35]" /> Gurugram, Haryana</p>
                <div className="relative h-40 overflow-hidden rounded-2xl bg-[#eff8eb]">
                  <div className="absolute inset-0 opacity-70" style={{ backgroundImage: "linear-gradient(#d0e5ca 1px, transparent 1px), linear-gradient(90deg, #d0e5ca 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
                  <span className="absolute left-1/2 top-1/2 rounded-full bg-[#103f35] px-3 py-1 text-xs font-black text-white">We Are Here</span>
                </div>
              </div>
              <form className="space-y-3">
                {["Full name", "Email address", "Subject"].map((label) => (
                  <input key={label} className="w-full rounded-lg border border-[#dfe9dd] px-4 py-3 text-sm outline-none focus:border-[#b8f986]" placeholder={label} />
                ))}
                <textarea className="h-28 w-full rounded-lg border border-[#dfe9dd] px-4 py-3 text-sm outline-none focus:border-[#b8f986]" placeholder="Message" />
                <button className="w-full rounded-lg bg-[#b8f986] px-4 py-3 text-sm font-black text-[#073b31]" type="button">
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white px-5 py-16 shadow-2xl shadow-[#b8d5b2]/35 sm:px-8">
            <FadeIn className="text-center">
              <p className="text-xs font-bold text-[#8a9b94]">FAQ</p>
              <h2 className="mt-3 text-4xl font-black tracking-[-0.035em]">Frequently Asked Questions</h2>
            </FadeIn>
            <div className="mt-8 space-y-3">
              {faqs.map(([question, answer], index) => (
                <div key={question} className="overflow-hidden rounded-xl bg-[#eff8eb]">
                  <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-black" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                    {question}
                    <ChevronDown className={`shrink-0 transition ${openFaq === index ? "rotate-180" : ""}`} size={18} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? "max-h-40" : "max-h-0"}`}>
                    <p className="px-5 pb-4 text-sm leading-6 text-[#526760]">{answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="mt-8 rounded-t-[2rem] bg-white px-5 py-12 sm:px-8">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_2fr]">
            <div>
              <Logo />
              <p className="mt-4 max-w-sm text-sm leading-6 text-[#6e8078]">India's complete business finance platform for GST invoices, payroll, reports, tax dashboards, projects, and budgets.</p>
              <p className="mt-5 text-xs font-bold text-[#8a9b94]">© 2026 Flance</p>
            </div>
            <div className="grid grid-cols-3 gap-6 text-sm">
              {[
                ["Product", "Invoicing", "Payroll", "Reports", "Pricing"],
                ["Company", "About", "Blog", "Careers", "Contact"],
                ["Legal", "Privacy Policy", "Terms of Service", "Refund Policy"],
              ].map(([heading, ...items]) => (
                <div key={heading}>
                  <h3 className="font-black">{heading}</h3>
                  <div className="mt-4 grid gap-2 text-[#6e8078]">
                    {items.map((item) => <a key={item} href="/">{item}</a>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mx-auto mt-10 max-w-6xl border-t border-[#dfe9dd] pt-6 text-center text-xs font-bold text-[#8a9b94]">
            Made in India · Secured by Razorpay · GST Compliant
          </div>
        </footer>
      </div>
    </div>
  );
}

export default LandingPage;
