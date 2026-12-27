import React, { useEffect, useRef, useState } from 'react';

const CONFIG = {
  brandName: 'DB 360',
  tagline: 'AI & Digital Skills',
  poweredByText: 'Powered by RAMMS GROUPS',
  companyUrl: 'https://rammsgroups.in',
  companyName: 'RAMMS GROUPS',
  udyamNo: 'UDYAM-UP-70-0040454',
  email: 'info@rammsgroups.in',
  whatsappDisplay: '+91 91237 42511',
  whatsappNumber: '919123742511',
  lastUpdated: '27 December 2026',
  // Keep exact filename matching your public/ folder
  customLogoUrl: '/db360-logo.png',
  // Official Razorpay Payment Button IDs (data-payment_button_id from Dashboard Copy Code):
  razorpayButtonIds: {
    demo0: '',
    starter149: 'pl_UGyzhLDYE56RTe',
    creator299: '', // Creator Plan (₹299) ka pl_... ID yahan dalein
    complete599: '', // Complete Plan (₹599) ka pl_... ID yahan dalein
  },
  // Optional fallback Payment Page links (used only if buttonId above is empty):
  razorpayLinks: {
    demo0: '',
    starter149: '',
    creator299: '',
    complete599: '',
  },
  // Live course portal URLs mapped to each plan's Access button:
  courseAccessUrls: {
    demo0: '',
    starter149: 'https://starterplan.rammsgroups.in/',
    creator299: 'https://creatorplan.rammsgroups.in/',
    complete599: 'https://completeplan.rammsgroups.in/',
  },
};

const STATS = [
  { value: '4 Tools', label: 'ChatGPT, Canva, Gemini & Claude' },
  { value: '₹149 – ₹599', label: 'Simple One-Time Plans' },
  { value: 'Up to ₹195', label: 'Refer & Earn Per Sale' },
  { value: '5% / 5 Days', label: 'Clear Refund Policy' },
];

const TOOLS_INFO = [
  {
    key: 'gpt',
    name: 'ChatGPT',
    subtitle: 'Smart Writing & Daily Help',
    planTag: '₹149+ Plan',
    accent: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)',
    points: [
      'Write clear prompts in simple language',
      'Create study notes, emails, and replies fast',
      'Save time on daily planning and ideas',
    ],
  },
  {
    key: 'canva',
    name: 'Canva',
    subtitle: 'Clean Visual Design',
    planTag: '₹299+ Plan',
    accent: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
    points: [
      'Make posters, banners, and thumbnails',
      'Build clean slide decks and social posts',
      'Use ready layouts for business branding',
    ],
  },
  {
    key: 'gemini',
    name: 'Gemini',
    subtitle: 'Fast Research & Summaries',
    planTag: '₹299+ Plan',
    accent: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
    points: [
      'Research topics and organize ideas quickly',
      'Summarize long notes and documents',
      'Pair text planning with visual tasks',
    ],
  },
  {
    key: 'claude',
    name: 'Claude',
    subtitle: 'Long Writing & Coding Help',
    planTag: '₹599 Plan',
    accent: 'linear-gradient(135deg, #102a6b 0%, #1d4ed8 100%)',
    points: [
      'Draft structured reports and proposals',
      'Create clean webpage and code drafts',
      'Handle large text projects with clarity',
    ],
  },
];

const DEMO_PACK = {
  id: 'demo0',
  tier: 'Free Demo',
  title: 'Free AI Overview Demo',
  price: '₹0',
  tools: ['AI Basics', 'Course Guide', 'Sample Lesson'],
  summary:
    'Preview the learning structure at no cost before choosing any paid plan.',
};

const COURSES = [
  {
    id: 'starter149',
    tier: 'Starter Plan',
    title: 'ChatGPT Course',
    price: '₹149',
    tools: ['ChatGPT'],
    bestFor: 'Beginners & Students',
    badge: '',
    cardStyle: '',
    bundleNote: '',
    features: [
      'Step-by-step ChatGPT basics and clear prompts',
      'Study notes, summaries, and daily writing tasks',
      'Email, message, and social caption practice',
      'Works smoothly on both mobile and laptop',
    ],
  },
  {
    id: 'creator299',
    tier: 'Creator Plan',
    title: 'ChatGPT + Canva + Gemini',
    price: '₹299',
    tools: ['ChatGPT', 'Canva', 'Gemini'],
    bestFor: 'Creators, Freelancers & Small Shops',
    badge: 'Most Popular',
    cardStyle: 'popular',
    bundleNote: 'Includes the full ₹149 Plan',
    features: [
      'Everything inside the ₹149 ChatGPT Course',
      'Canva design for posters, slides, and thumbnails',
      'Gemini for quick research and content planning',
      'Simple workflow to create and design faster',
    ],
  },
  {
    id: 'complete599',
    tier: 'Complete Plan',
    title: 'ChatGPT + Canva + Gemini + Claude',
    price: '₹599',
    tools: ['ChatGPT', 'Canva', 'Gemini', 'Claude'],
    bestFor: 'Complete AI Learning Bundle',
    badge: 'Best Value',
    cardStyle: 'best-value',
    bundleNote: 'Includes BOTH ₹149 + ₹299 Plans',
    features: [
      'Full access to both the ₹149 and ₹299 plans',
      'Claude for long documents, reports, and plans',
      'Website and basic coding workflow guidance',
      'Complete four-tool daily productivity bundle',
    ],
  },
];

const COMPARE_ROWS = [
  { feature: 'ChatGPT Course', demo: 'Preview', p149: '✓', p299: '✓', p599: '✓' },
  { feature: 'Canva Design Module', demo: '—', p149: '—', p299: '✓', p599: '✓' },
  { feature: 'Gemini Research Module', demo: '—', p149: '—', p299: '✓', p599: '✓' },
  { feature: 'Claude Writing & Coding Module', demo: '—', p149: '—', p299: '—', p599: '✓' },
  { feature: 'Includes Earlier Lower Plans', demo: '—', p149: '—', p299: '₹149 Included', p599: '₹149 + ₹299' },
  { feature: 'Dedicated Course Video Portal', demo: 'Soon', p149: 'Live', p299: 'Live', p599: 'Live' },
  { feature: 'One-Time Payment (No Auto-Pay)', demo: 'Free', p149: '✓', p299: '✓', p599: '✓' },
  { feature: 'Paid AI Tool Subscriptions Included', demo: 'No', p149: 'No', p299: 'No', p599: 'No' },
];

const REFER_TIERS = [
  {
    id: 'starter149',
    plan: '₹149 Plan Referral',
    commission: '₹49',
    sub: 'Per confirmed sale of the ChatGPT Course',
    example: 'Example: 10 sales = ₹490',
    top: false,
  },
  {
    id: 'creator299',
    plan: '₹299 Plan Referral',
    commission: '₹110',
    sub: 'Per confirmed sale of ChatGPT + Canva + Gemini',
    example: 'Example: 10 sales = ₹1,100',
    top: false,
  },
  {
    id: 'complete599',
    plan: '₹599 Plan Referral',
    commission: '₹195',
    sub: 'Per confirmed sale of the Complete 4-Tool Bundle',
    example: 'Example: 10 sales = ₹1,950',
    top: true,
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Choose Your Plan',
    desc: 'Pick the ₹0 Free Demo or choose from ₹149, ₹299, or ₹599 based on the tools you want.',
  },
  {
    num: '02',
    title: 'Pay Officially',
    desc: 'Complete a one-time payment only through official RAMMS GROUPS checkout links or invoices.',
  },
  {
    num: '03',
    title: 'Use Access Button',
    desc: 'Click the Access button on your plan card to open your dedicated course video portal.',
  },
  {
    num: '04',
    title: 'Learn at Your Pace',
    desc: 'Practice easily on mobile or laptop without any monthly subscription pressure.',
  },
];

const FAQS = [
  {
    q: 'If I buy the ₹599 plan, do I get the ₹149 and ₹299 plans too?',
    a: 'Yes. The ₹599 Complete Plan includes full access to both the ₹149 ChatGPT plan and the ₹299 Creator plan along with the Claude module. Similarly, the ₹299 plan includes the ₹149 plan.',
  },
  {
    q: 'Where does the Access button next to Enroll Now open?',
    a: 'Each paid plan opens its own dedicated DB 360 course portal subdomain: starterplan.rammsgroups.in (₹149), creatorplan.rammsgroups.in (₹299), and completeplan.rammsgroups.in (₹599). Access links are strictly for personal learning use only.',
  },
  {
    q: 'When is a refund NOT given?',
    a: 'No refund is given if you have viewed, opened, downloaded, or used more than 5% of the course content, or if the request is sent after 5 days (120 hours) from purchase.',
  },
  {
    q: 'Are paid AI subscriptions (ChatGPT Plus, Canva Pro, Claude Pro) included?',
    a: 'No. The fee covers DB 360 learning content only. Paid subscriptions to third-party platforms are excluded, and you can practice using their free tiers.',
  },
  {
    q: 'How does the Refer & Earn section work?',
    a: 'It is open to everyone right inside this website. Click Refer & Earn in the top menu to view commission tiers (₹49 on ₹149, ₹110 on ₹299, ₹195 on ₹599) and join directly on WhatsApp.',
  },
  {
    q: 'How is DB 360 connected to RAMMS GROUPS?',
    a: 'DB 360 is powered by RAMMS GROUPS (MSME Udyam Reg: UDYAM-UP-70-0040454). Official billing, receipts, and support run through RAMMS GROUPS channels.',
  },
];

function RazorpayButton({ buttonId }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !buttonId) return;

    container.textContent = '';

    const form = document.createElement('form');
    form.className = 'rzp-btn-form';

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/payment-button.js';
    script.async = true;
    script.setAttribute('data-payment_button_id', buttonId);

    form.appendChild(script);
    container.appendChild(form);

    return () => {
      container.textContent = '';
    };
  }, [buttonId]);

  return <div ref={containerRef} className="rzp-btn-slot" />;
}

function DbLogoMark({ size = 40 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      setImgFailed(true);
    }
  }, []);

  if (CONFIG.customLogoUrl && !imgFailed) {
    return (
      <img
        ref={imgRef}
        src={CONFIG.customLogoUrl}
        alt={`${CONFIG.brandName} Logo`}
        className="brand-logo-img"
        style={{ height: `${size}px` }}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="brand-mark-svg"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#102a6b" />
      <path d="M54 26 A23 23 0 1 1 43.5 12" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="50.3" cy="18" r="3.2" fill="#ffffff" />
      <path d="M18 22.5 L22.5 22.5 C28 22.5 30 26.2 30 32 C30 37.8 28 41.5 22.5 41.5 L18 41.5 Z" stroke="#ffffff" strokeWidth="3.7" strokeLinejoin="round" />
      <path d="M34.5 41.5 L34.5 22.5 L40.2 22.5 C43.8 22.5 45.2 24.6 45.2 27.1 C45.2 29.6 43.6 31.6 40 31.6 L34.5 31.6 M40.2 31.6 C44.6 31.6 46.5 33.8 46.5 36.6 C46.5 39.5 44.5 41.5 40.6 41.5 L34.5 41.5" stroke="#38bdf8" strokeWidth="3.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ToolSvg({ type }) {
  if (type === 'gpt') {
    return (
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h8" />
        <path d="M8 13h5" />
      </svg>
    );
  }
  if (type === 'canva') {
    return (
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="18" height="14" x="3" y="5" rx="3" />
        <circle cx="8.5" cy="10" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
    );
  }
  if (type === 'gemini') {
    return (
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2 14.8 9.2 22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8Z" />
      </svg>
    );
  }
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  );
}

function CheckSvg() {
  return (
    <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function LockSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="11" x="3" y="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function UsersSvg() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function ShieldSvg() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function PlaySvg() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="14" x="2" y="5" rx="3" />
      <path d="m10 9 5 3-5 3V9Z" />
    </svg>
  );
}

function ChatSvg() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export default function Db360App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalState, setModalState] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalState(null);
    };
    window.addEventListener('keydown', onKeyDown);

    // Ensure direct links like /#refer scroll straight to the section on load
    let hashTimer;
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      hashTimer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (hashTimer) window.clearTimeout(hashTimer);
    };
  }, []);

  const buildEnrollWaUrl = (course) => {
    const text = `Hello DB 360 Team, I want to enroll in ${course.title} (${course.price}). Please share the official payment link.`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildAccessWaUrl = (course) => {
    const text = `Hello DB 360 Team, I want access details for the ${course.title} (${course.price}) video portal.`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildReferWaUrl = (label = 'All Plans') => {
    const text = `Hello DB 360 Team, I want to join the Refer & Earn program (${label}). Please share my referral details.`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleEnrollClick = (course) => {
    const paymentUrl = CONFIG.razorpayLinks[course.id];
    if (paymentUrl) {
      window.open(paymentUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalState({ mode: 'enroll', course });
  };

  const handleAccessClick = (course) => {
    const portalUrl = CONFIG.courseAccessUrls[course.id];
    if (portalUrl) {
      window.open(portalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalState({ mode: 'access', course });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      {/* Fixed Lightweight Navbar */}
      <div className="navbar-wrap">
        <header className="navbar">
          <a href="#top" className="brand" aria-label="DB 360 Home">
            <DbLogoMark size={40} />
            <span className="brand-text">
              <span className="brand-title">{CONFIG.brandName}</span>
              <span className="brand-sub">{CONFIG.tagline}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            <a href="#tools">Tools</a>
            <a href="#courses">Plans</a>
            <a href="#refer">Refer &amp; Earn</a>
            <a href="#policies">Policies</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a
              href={CONFIG.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass btn-sm btn-powered"
            >
              {CONFIG.companyName} ↗
            </a>
            <a href="#contact" className="btn btn-primary btn-sm btn-nav-contact">
              Contact Us
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </header>

        {menuOpen && (
          <div className="mobile-menu">
            <a href="#tools" onClick={() => setMenuOpen(false)}>AI Tools</a>
            <a href="#courses" onClick={() => setMenuOpen(false)}>Plans (₹0 – ₹599)</a>
            <a href="#refer" onClick={() => setMenuOpen(false)}>Refer &amp; Earn</a>
            <a href="#roadmap" onClick={() => setMenuOpen(false)}>How It Works</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About DB 360</a>
            <a href="#terms" onClick={() => setMenuOpen(false)}>Terms &amp; Conditions</a>
            <a href="#refund" onClick={() => setMenuOpen(false)}>Refund Policy</a>
            <a href="#privacy" onClick={() => setMenuOpen(false)}>Privacy Policy</a>
            <a href="#disclaimer" onClick={() => setMenuOpen(false)}>Disclaimer</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <a href="#contact" className="btn btn-primary btn-full" onClick={() => setMenuOpen(false)}>
              Contact Us
            </a>
            <a
              href={CONFIG.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass btn-full"
            >
              Visit {CONFIG.companyName} ↗
            </a>
          </div>
        )}
      </div>

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="pill">
                <span className="pill-dot" />
                {CONFIG.brandName} • {CONFIG.poweredByText}
              </div>

              <h1 className="hero-title">
                Learn Practical <span className="text-gradient">AI &amp; Digital Skills</span> With Ease
              </h1>

              <p className="hero-desc">
                Simple, step-by-step training on ChatGPT, Canva, Gemini, and Claude.
                Start free with the ₹0 demo or choose one-time plans from ₹149 to ₹599
                with zero monthly charges.
              </p>

              <div className="hero-cta">
                <a href="#courses" className="btn btn-primary">
                  View Plans
                </a>
                <a href="#refer" className="btn btn-whatsapp">
                  Refer &amp; Earn
                </a>
                <a
                  href={CONFIG.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass"
                >
                  RAMMS GROUPS ↗
                </a>
              </div>

              <div className="trust-row">
                <span className="trust-chip">MSME: {CONFIG.udyamNo}</span>
                <span className="trust-chip">One-Time Fee</span>
                <span className="trust-chip">5% Usage Refund Rule</span>
                <span className="trust-chip">Mobile &amp; Laptop Ready</span>
              </div>
            </div>

            <aside className="glass-stack-card" aria-label="Plan Summary">
              <div className="stack-head">
                <span>
                  <span className="stack-dot" />
                  DB 360 Plans
                </span>
                <span>{CONFIG.poweredByText}</span>
              </div>

              <div className="stack-rows">
                <div className="stack-row">
                  <div>
                    <strong>Free Demo</strong>
                    <small>Quick Overview</small>
                  </div>
                  <span className="stack-price">₹0</span>
                </div>
                <div className="stack-row">
                  <div>
                    <strong>Starter Plan</strong>
                    <small>ChatGPT</small>
                  </div>
                  <span className="stack-price">₹149</span>
                </div>
                <div className="stack-row active">
                  <div>
                    <strong>Creator Plan ★</strong>
                    <small>ChatGPT + Canva + Gemini (incl. ₹149)</small>
                  </div>
                  <span className="stack-price">₹299</span>
                </div>
                <div className="stack-row">
                  <div>
                    <strong>Complete Plan</strong>
                    <small>All 4 Tools (incl. ₹149 + ₹299)</small>
                  </div>
                  <span className="stack-price">₹599</span>
                </div>
              </div>

              <div className="stack-foot">
                <span>Dedicated course video portals</span>
                <a href="#courses" style={{ color: '#1d4ed8', fontWeight: 700 }}>
                  Explore →
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="stats-strip" aria-label="Key Highlights">
          <div className="container stats-grid">
            {STATS.map((s) => (
              <div key={s.value} className="stat-card">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Tools Covered */}
        <section className="section" id="tools">
          <div className="container">
            <div className="section-head">
              <span className="section-label">What You Learn</span>
              <h2>Tools Covered in Our Courses</h2>
              <p>
                Clear, practical training on four everyday AI and design tools —
                built in simple language for real use.
              </p>
            </div>

            <div className="tools-grid">
              {TOOLS_INFO.map((tool) => (
                <article
                  key={tool.key}
                  className="tool-card"
                  style={{ '--tool-accent': tool.accent }}
                >
                  <div className="tool-top">
                    <div className="tool-icon-wrap">
                      <ToolSvg type={tool.key} />
                    </div>
                    <span className="tool-plan-pill">{tool.planTag}</span>
                  </div>
                  <h3>{tool.name}</h3>
                  <p className="tool-sub">{tool.subtitle}</p>
                  <ul className="tool-points">
                    {tool.points.map((pt) => (
                      <li key={pt}>
                        <span className="tool-dot" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing & Course Cards */}
        <section className="section" id="courses">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Simple Pricing</span>
              <h2>Choose Your Plan</h2>
              <p>
                One-time payment with no hidden fees. Buy the ₹599 Complete Plan
                and get both the ₹149 and ₹299 plans included.
              </p>
            </div>

            <div className="demo-banner">
              <div className="demo-copy">
                <span className="demo-tag">₹0 • Free Demo</span>
                <h3>Try the Free AI Overview First</h3>
                <p>{DEMO_PACK.summary}</p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleAccessClick(DEMO_PACK)}
              >
                Access Free Demo
              </button>
            </div>

            <div className="courses-grid">
              {COURSES.map((course) => {
                const accessUrl = CONFIG.courseAccessUrls[course.id];
                const buttonId = CONFIG.razorpayButtonIds[course.id];
                return (
                  <article
                    key={course.id}
                    className={`course-card ${course.cardStyle}`}
                  >
                    {course.badge && (
                      <span
                        className={`badge-top ${
                          course.cardStyle === 'best-value' ? 'emerald' : ''
                        }`}
                      >
                        {course.badge}
                      </span>
                    )}

                    <span className="tier-name">{course.tier}</span>
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-best">{course.bestFor}</p>

                    <div className="price-row">
                      <span className="price">{course.price}</span>
                      <span className="price-note">one-time fee</span>
                    </div>

                    {course.bundleNote && (
                      <div className="bundle-callout">
                        <span>✓</span> {course.bundleNote}
                      </div>
                    )}

                    <div className="tool-pills">
                      {course.tools.map((tool) => (
                        <span key={tool} className="tool-pill">
                          {tool}
                        </span>
                      ))}
                    </div>

                    <ul className="course-features">
                      {course.features.map((item) => (
                        <li key={item}>
                          <CheckSvg />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={`course-btn-group ${buttonId ? 'has-rzp' : ''}`}>
                      {buttonId ? (
                        <RazorpayButton key={buttonId} buttonId={buttonId} />
                      ) : (
                        <button
                          type="button"
                          className={`btn ${
                            course.cardStyle === 'popular' ? 'btn-primary' : 'btn-ink'
                          }`}
                          onClick={() => handleEnrollClick(course)}
                        >
                          Enroll Now
                        </button>
                      )}

                      {accessUrl ? (
                        <a
                          href={accessUrl}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="btn btn-glass"
                          aria-label={`Open ${course.tier} portal`}
                        >
                          <LockSvg /> Access
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-glass"
                          onClick={() => handleAccessClick(course)}
                        >
                          <LockSvg /> Access
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="compare-wrap">
              <table className="compare-table" aria-label="Plan Comparison">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>₹0 Demo</th>
                    <th>₹149 Starter</th>
                    <th className="highlight-col">₹299 Creator ★</th>
                    <th>₹599 Complete</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td>{row.feature}</td>
                      <td>{row.demo}</td>
                      <td className={row.p149 === '✓' ? 'tbl-yes' : row.p149 === '—' ? 'tbl-no' : ''}>
                        {row.p149}
                      </td>
                      <td
                        className={`highlight-col ${
                          row.p299 === '✓' ? 'tbl-yes' : row.p299 === '—' ? 'tbl-no' : ''
                        }`}
                      >
                        {row.p299}
                      </td>
                      <td className={row.p599 === '✓' ? 'tbl-yes' : row.p599 === '—' ? 'tbl-no' : ''}>
                        {row.p599}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="course-note">
              <strong>Note:</strong> Paid third-party subscriptions (ChatGPT Plus,
              Canva Pro, Gemini Advanced, Claude Pro) are not included in any plan.
              Official course portals:{' '}
              <strong>starterplan.rammsgroups.in</strong> (₹149),{' '}
              <strong>creatorplan.rammsgroups.in</strong> (₹299), and{' '}
              <strong>completeplan.rammsgroups.in</strong> (₹599).
            </p>
          </div>
        </section>

        {/* ===================== DEDICATED REFER & EARN SECTION (Same Website) ===================== */}
        <section className="section" id="refer">
          <div className="container">
            <div
              style={{
                background: 'linear-gradient(145deg, #ffffff 0%, #f0fdf9 58%, #f0f7ff 100%)',
                border: '1px solid rgba(16, 185, 129, 0.28)',
                borderRadius: '26px',
                padding: '34px 22px',
                boxShadow: '0 12px 28px rgba(16, 42, 107, 0.06)',
              }}
            >
              <div className="section-head" style={{ marginBottom: '30px' }}>
                <span className="section-label">Open Program • WhatsApp Only</span>
                <h2>DB 360 Refer &amp; Earn</h2>
                <p>
                  Open to everyone. Share DB 360 plans and earn a fixed commission on
                  every confirmed, non-refunded sale. All joining and tracking happens
                  only on WhatsApp.
                </p>
              </div>

              <div className="refer-grid">
                {REFER_TIERS.map((tier) => (
                  <div key={tier.id} className={`refer-card ${tier.top ? 'top' : ''}`}>
                    <span className="refer-plan-tag">{tier.plan}</span>
                    <div className="refer-earning">{tier.commission}</div>
                    <p className="refer-sub">{tier.sub}</p>
                    <div className="refer-sample">{tier.example}</div>
                    <a
                      href={buildReferWaUrl(`${tier.plan} - ${tier.commission} commission`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-full"
                    >
                      Join on WhatsApp ↗
                    </a>
                  </div>
                ))}
              </div>

              <div className="refer-rules-box" style={{ marginBottom: 0 }}>
                <h2>Simple Referral Rules</h2>
                <ul className="refer-rules-list">
                  <li>• <strong>₹49</strong> commission on every confirmed <strong>₹149</strong> sale.</li>
                  <li>• <strong>₹110</strong> commission on every confirmed <strong>₹299</strong> sale.</li>
                  <li>• <strong>₹195</strong> commission on every confirmed <strong>₹599</strong> sale.</li>
                  <li>• Message us on WhatsApp only (no email or online form needed).</li>
                  <li>• Payout applies only after successful payment that is not refunded.</li>
                  <li>• Earnings depend on real confirmed referrals (no guaranteed income).</li>
                </ul>
                <div style={{ marginTop: '18px', textAlign: 'center' }}>
                  <a
                    href={buildReferWaUrl('All Plans')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    Start Refer &amp; Earn on WhatsApp ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Step Process */}
        <section className="section" id="roadmap">
          <div className="container">
            <div className="section-head">
              <span className="section-label">How It Works</span>
              <h2>Four Simple Steps</h2>
              <p>Easy enrollment, dedicated course portals, and clear billing.</p>
            </div>

            <div className="steps-grid">
              {STEPS.map((step) => (
                <div key={step.num} className="step-card">
                  <div className="step-num">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-head">
              <span className="section-label">About DB 360</span>
              <h2>Simple Learning, {CONFIG.poweredByText}</h2>
              <p>
                DB 360 focuses on easy, practical digital training with official
                billing and support powered by RAMMS GROUPS.
              </p>
            </div>

            <div className="info-grid-3">
              <div className="glass-box">
                <div className="box-icon">
                  <UsersSvg />
                </div>
                <h3>Who Can Join</h3>
                <p>
                  No coding background is needed. Every topic is explained in
                  simple, clear steps.
                </p>
                <ul className="mini-list">
                  <li>• Students and beginners</li>
                  <li>• Content creators and freelancers</li>
                  <li>• Small shop owners and local teams</li>
                  <li>• Anyone learning daily AI tools</li>
                </ul>
              </div>

              <div className="glass-box">
                <div className="box-icon">
                  <ShieldSvg />
                </div>
                <h3>Official Billing &amp; Trust</h3>
                <p>
                  Every official order and receipt runs through verified RAMMS
                  GROUPS channels only.
                </p>
                <ul className="mini-list">
                  <li>• Brand: <strong>{CONFIG.brandName}</strong></li>
                  <li>• <strong>{CONFIG.poweredByText}</strong></li>
                  <li>• MSME Reg: <strong>{CONFIG.udyamNo}</strong></li>
                  <li>• Email: <strong>{CONFIG.email}</strong></li>
                </ul>
              </div>

              <div className="glass-box">
                <div className="box-icon">
                  <PlaySvg />
                </div>
                <h3>Free Awareness Videos</h3>
                <p>
                  We also share free public awareness videos alongside our paid
                  AI learning bundles.
                </p>
                <ul className="mini-list">
                  <li>• Quick beginner AI tips</li>
                  <li>• Basic cyber insurance awareness</li>
                  <li>• Basic fire insurance awareness</li>
                  <li>• Educational only (not licensed advice)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Contact Us (No Form / No Sheets Here) */}
        <section className="section" id="contact">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Support</span>
              <h2>Contact Us</h2>
              <p>
                Use the official channels below for course help, payment checks, or
                refund requests. Online forms are handled only on RAMMS GROUPS.
              </p>
            </div>

            <div className="contact-cards-grid">
              <div className="contact-glass-card">
                <small>Official WhatsApp &amp; Phone</small>
                <strong>{CONFIG.whatsappDisplay}</strong>
                <p>
                  Fastest way for enrollment help, course portal access, and
                  referral support.
                </p>
                <div className="contact-action-row">
                  <a
                    href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent('Hello DB 360 Team, I have a question about your courses.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                  >
                    Chat on WhatsApp ↗
                  </a>
                </div>
              </div>

              <div className="contact-glass-card">
                <small>Official Email</small>
                <strong>{CONFIG.email}</strong>
                <p>
                  Use email for invoice copies, billing verification, refund
                  requests, and privacy queries.
                </p>
                <div className="contact-action-row">
                  <a href={`mailto:${CONFIG.email}`} className="btn btn-primary btn-sm">
                    Send Email
                  </a>
                  <button
                    type="button"
                    className="btn btn-glass btn-sm"
                    onClick={handleCopyEmail}
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="contact-glass-card">
                <small>{CONFIG.poweredByText}</small>
                <strong>rammsgroups.in</strong>
                <p>
                  Visit the main RAMMS GROUPS website for official company
                  contact options and verified links.
                </p>
                <div className="contact-action-row">
                  <a
                    href={CONFIG.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ink btn-sm"
                  >
                    Visit rammsgroups.in ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq">
          <div className="container">
            <div className="section-head">
              <span className="section-label">FAQ</span>
              <h2>Common Questions</h2>
            </div>

            <div className="faq-list">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{faq.q}</span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <div className="faq-answer">{faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Policies Navigation */}
        <section className="policy-nav-bar" id="policies">
          <div className="container">
            <div className="section-head" style={{ marginBottom: '20px' }}>
              <span className="section-label">Policies</span>
              <h2>Terms, Refund, Privacy &amp; Disclaimer</h2>
              <p>Please read these clear rules before enrolling.</p>
            </div>
            <div className="policy-tabs">
              <a href="#terms" className="policy-tab">Terms &amp; Conditions</a>
              <a href="#refund" className="policy-tab">Refund Policy</a>
              <a href="#privacy" className="policy-tab">Privacy Policy</a>
              <a href="#disclaimer" className="policy-tab">Disclaimer</a>
            </div>
          </div>
        </section>

        {/* Section 01: Strengthened Terms & Conditions */}
        <section className="policy-section" id="terms">
          <div className="container">
            <div className="policy-wrapper">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 01</span>
                  <h2>Terms &amp; Conditions</h2>
                </div>
                <span className="policy-meta">Updated: {CONFIG.lastUpdated}</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause">
                  <h3>1. Acceptance &amp; Official Domains</h3>
                  <p>
                    By accessing, browsing, or buying any DB 360 plan, you agree to
                    these legally binding Terms. DB 360 is powered by{' '}
                    {CONFIG.companyName} (MSME Udyam Reg: {CONFIG.udyamNo}). These
                    terms apply across{' '}
                    <strong>db360.rammsgroups.in</strong>,{' '}
                    <strong>starterplan.rammsgroups.in</strong>,{' '}
                    <strong>creatorplan.rammsgroups.in</strong>, and{' '}
                    <strong>completeplan.rammsgroups.in</strong> (with official
                    billing on <strong>rammsgroups.in</strong>). For DB 360 plans,
                    these specific DB 360 terms apply instead of general agency/ERP
                    service terms.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>2. Course Plans, Bundles &amp; Exclusions</h3>
                  <p>
                    DB 360 offers digital learning plans at ₹0 (Demo), ₹149
                    (Starter), ₹299 (Creator, including the ₹149 plan), and ₹599
                    (Complete, including both the ₹149 and ₹299 plans). All fees
                    cover DB 360 educational content only. Paid third-party AI
                    subscriptions (such as ChatGPT Plus, Canva Pro, Gemini
                    Advanced, or Claude Pro) are strictly excluded.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>3. Official One-Time Payments &amp; Anti-Fraud</h3>
                  <p>
                    All plan fees are one-time payments with no automatic monthly
                    renewal. Payments are valid only when made through official{' '}
                    {CONFIG.companyName} invoices or approved checkout links and
                    buttons on <strong>rammsgroups.in</strong> and{' '}
                    <strong>db360.rammsgroups.in</strong>. No individual or
                    representative may charge extra beyond the listed price or accept
                    cash or personal UPI transfers. Unverified payments are not valid.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>4. Eligibility, Guardian Consent &amp; Accuracy</h3>
                  <p>
                    You agree to provide accurate name, mobile/WhatsApp number, and
                    email details for billing, support, and portal verification.
                    Learners under 18 years of age may enroll, pay, or participate
                    only with the explicit permission and supervision of a legal
                    guardian or family adult.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>5. Personal License, Link Protection &amp; Anti-Piracy</h3>
                  <p>
                    Each purchase grants one single-buyer, non-transferable,
                    revocable license for personal learning only. Sharing portal
                    links or credentials, forwarding paid videos, screen-recording,
                    copying, downloading for redistribution, reselling, or uploading
                    DB 360 content publicly or on social/messaging groups is
                    strictly prohibited.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>6. Content Updates, Hosting &amp; Portal Availability</h3>
                  <p>
                    Course parts may be uploaded progressively (Part 1, Part 2,
                    etc.) and updated, reorganized, or replaced when AI tools
                    evolve. Portals rely on third-party hosting, DNS/CDN, SSL, and
                    embedded video platforms such as YouTube; brief maintenance,
                    browser caching, or provider outages may occasionally occur. We
                    reserve the right to update portal URLs or enable login/passcode
                    protection at any time to safeguard buyer access.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>7. Intellectual Property &amp; Third-Party Marks</h3>
                  <p>
                    All original DB 360 lessons, video scripts, graphics, website
                    code, text, and brand assets belong to DB 360 /{' '}
                    {CONFIG.companyName}. Third-party names including ChatGPT
                    (OpenAI), Canva, Gemini (Google), and Claude (Anthropic) belong
                    to their respective owners and are used solely for educational
                    reference with no affiliation, sponsorship, or endorsement.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>8. Acceptable Use &amp; Prohibited Conduct</h3>
                  <p>
                    You must not attempt to hack, scrape, copy source files, bypass
                    access controls, embed our course portals on other sites,
                    impersonate DB 360 or {CONFIG.companyName}, spread misleading
                    claims, harass support staff, or use course skills for spam,
                    fraud, phishing, or any unlawful activity under Indian law.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>9. Refer &amp; Earn Rules (WhatsApp Only)</h3>
                  <p>
                    The optional single-tier Refer &amp; Earn program (₹49 on ₹149,
                    ₹110 on ₹299, ₹195 on ₹599) runs exclusively on WhatsApp. It is
                    not a job offer, investment plan, or multi-level/chain-referral
                    scheme. Commission applies solely to verified, paid, and
                    non-refunded sales. Self-referrals, fake leads, or misleading
                    income promises cancel payout eligibility.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>10. Refunds &amp; Chargeback Verification</h3>
                  <p>
                    Refunds strictly follow Section 02 below (within 5 days / 120
                    hours and 5% or less course content usage). Before filing any
                    bank dispute or payment chargeback, you agree to email{' '}
                    <strong>{CONFIG.email}</strong> so we can review and resolve
                    the issue fairly. For invalid or abusive chargebacks, we may
                    submit payment receipts, access timestamps, and these Terms to
                    the payment processor or bank.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>11. Suspension, Termination &amp; Enforcement</h3>
                  <p>
                    DB 360 may immediately restrict, suspend, or permanently remove
                    access without refund upon detecting piracy, link sharing,
                    resale, fraud, policy violations, abusive behavior, or false
                    disputes. Serious fraud, forgery, unauthorized fee collection,
                    or content theft may also be pursued under applicable Indian
                    laws, including the Information Technology Act, 2000 and the
                    Bharatiya Nyaya Sanhita, 2023.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>12. No Income Guarantee &amp; Liability Limit</h3>
                  <p>
                    Courses provide educational skills only, with zero guarantee of
                    income, clients, or jobs. To the maximum extent permitted by
                    Indian law, {CONFIG.companyName} and DB 360 are not liable for
                    indirect losses, lost profits, or third-party AI tool policy or
                    pricing changes. Our total maximum liability for any claim is
                    strictly limited to the fee actually paid by you for that
                    specific plan.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>13. Privacy, Updates &amp; Severability</h3>
                  <p>
                    Your contact and payment metadata is handled in line with
                    Section 03 and applicable Indian data protection laws
                    (including DPDP Act, 2023 principles). We may revise these Terms
                    at any time by updating the date shown above; continued use
                    after an update indicates acceptance. If any clause is held
                    unenforceable by a court, all remaining clauses stay in full
                    effect.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>14. Governing Law, Grievances &amp; Jurisdiction</h3>
                  <p>
                    These Terms are governed by the laws of the Republic of India.
                    For any complaint or grievance, email{' '}
                    <strong>{CONFIG.email}</strong> with your order details first;
                    we aim to review good-faith requests within ~7–14 working days.
                    Unresolved disputes are subject to the exclusive jurisdiction of
                    competent courts in{' '}
                    <strong>Siddharthnagar, Uttar Pradesh, India</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Refund Policy */}
        <section className="policy-section" id="refund">
          <div className="container">
            <div className="policy-wrapper">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 02</span>
                  <h2>Refund Policy</h2>
                </div>
                <span className="policy-meta">5% Usage Limit &amp; 5-Day Window</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause eligible">
                  <h3>✓ When You Can Get a Refund</h3>
                  <ul>
                    <li>• Request sent within 5 days (120 hours) of payment.</li>
                    <li>• You have viewed or used 5% or less of the course content.</li>
                    <li>• You paid twice by mistake for the same plan.</li>
                    <li>• Portal access was not delivered even after contacting support.</li>
                  </ul>
                </div>

                <div className="policy-clause ineligible">
                  <h3>✕ When No Refund Is Given</h3>
                  <ul>
                    <li>
                      • <strong>More than 5% used:</strong> If you open, watch,
                      download, or complete more than 5% of the course, no refund
                      will be given.
                    </li>
                    <li>• Request sent after 5 days (120 hours) from purchase.</li>
                    <li>• Asking for third-party paid subscriptions (ChatGPT Plus, Canva Pro, etc.).</li>
                    <li>• Link sharing, content copying, fake disputes, or unverified personal UPI payments.</li>
                  </ul>
                </div>

                <div className="policy-clause">
                  <h3>How to Ask for a Refund</h3>
                  <p>
                    Send an email to <strong>{CONFIG.email}</strong> with the
                    subject <em>&ldquo;DB 360 Refund Request&rdquo;</em> before
                    raising any bank dispute or chargeback, and share:
                  </p>
                  <ul>
                    <li>1. Your full name and plan (₹149 / ₹299 / ₹599)</li>
                    <li>2. Payment ID or official receipt screenshot</li>
                    <li>3. Your registered phone number and short reason</li>
                  </ul>
                </div>

                <div className="policy-clause">
                  <h3>Processing Time</h3>
                  <p>
                    We check course usage (the 5% limit) and payment proof first.
                    Approved refunds are typically sent within ~2 working days and
                    usually reach your bank or payment method in about 5–7 working
                    days. Since plans are one-time payments, there is no monthly
                    subscription to cancel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Privacy Policy */}
        <section className="policy-section" id="privacy">
          <div className="container">
            <div className="policy-wrapper">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 03</span>
                  <h2>Privacy Policy</h2>
                </div>
                <span className="policy-meta">Updated: {CONFIG.lastUpdated}</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause">
                  <h3>1. Details We Collect</h3>
                  <p>
                    When you buy a plan or message us, we may store your name,
                    phone/WhatsApp number, email, selected plan, and payment ID to
                    give you access and keep billing records.
                  </p>
                </div>
                <div className="policy-clause">
                  <h3>2. Safe Payments</h3>
                  <p>
                    Online payments run through trusted gateways like Razorpay. DB
                    360 does not see or store your card CVV, bank password, or UPI
                    PIN.
                  </p>
                </div>
                <div className="policy-clause">
                  <h3>3. How We Use Your Details</h3>
                  <ul>
                    <li>• Delivering access to official DB 360 course portals</li>
                    <li>• Sending receipts and verifying refund requests</li>
                    <li>• Handling Refer &amp; Earn tracking on WhatsApp</li>
                    <li>• Stopping duplicate orders, link misuse, and fraud</li>
                  </ul>
                </div>
                <div className="policy-clause">
                  <h3>4. Third-Party Hosting &amp; Services</h3>
                  <p>
                    This site does not collect online inquiry forms here. External
                    services used to run or support DB 360 — including Cloudflare
                    DNS/CDN, Vercel hosting, GitHub Pages, embedded YouTube video
                    players, Google Fonts, WhatsApp, and payment gateways — follow
                    their own privacy terms.
                  </p>
                </div>
                <div className="policy-clause">
                  <h3>5. No Selling of Data</h3>
                  <p>
                    We do not sell or rent your phone number or email to marketers.
                    Details are shared only when needed for payment processing,
                    course delivery, or legal requirements.
                  </p>
                </div>
                <div className="policy-clause">
                  <h3>6. Your Privacy Requests</h3>
                  <p>
                    You can ask to fix or delete optional contact details
                    (excluding required tax/billing records) by writing to{' '}
                    <strong>{CONFIG.email}</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Disclaimer */}
        <section className="policy-section" id="disclaimer" style={{ paddingBottom: '62px' }}>
          <div className="container">
            <div className="policy-wrapper">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 04</span>
                  <h2>Disclaimer &amp; Safety Notice</h2>
                </div>
                <span className="policy-meta">Official Notice</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause">
                  <h3>Independent Training Brand</h3>
                  <p>
                    DB 360 is an independent digital training brand powered by{' '}
                    {CONFIG.companyName}. It is not connected to, sponsored by, or
                    approved by OpenAI (ChatGPT), Canva, Google (Gemini), or
                    Anthropic (Claude).
                  </p>
                </div>
                <div className="policy-clause">
                  <h3>No Income or Job Promise</h3>
                  <p>
                    These courses teach practical tool skills. Results depend on
                    your own effort and practice. We do not promise guaranteed
                    income, clients, or jobs.
                  </p>
                </div>
                <div className="policy-clause highlight-full">
                  <h3>Free Awareness Content</h3>
                  <p>
                    Any free videos about cyber insurance or fire insurance are for
                    general learning only. They are not licensed insurance or
                    financial advice. Always check policy terms with a licensed
                    insurer before buying any insurance.
                  </p>
                </div>
              </div>

              <div className="policy-warning-box">
                <strong>Fraud Safety Alert &amp; Official Domains:</strong> DB 360
                and {CONFIG.companyName} charge no job application or joining fees.
                Do not pay unverified third-party sites or personal accounts.
                Verify everything only on{' '}
                <strong>https://rammsgroups.in</strong>,{' '}
                <strong>https://db360.rammsgroups.in</strong>,{' '}
                <strong>https://starterplan.rammsgroups.in</strong>,{' '}
                <strong>https://creatorplan.rammsgroups.in</strong>,{' '}
                <strong>https://completeplan.rammsgroups.in</strong>,{' '}
                <strong>{CONFIG.email}</strong>, or{' '}
                <strong>{CONFIG.whatsappDisplay}</strong>.
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand-row">
                <DbLogoMark size={38} />
                <h4>
                  {CONFIG.brandName} — {CONFIG.tagline}
                </h4>
              </div>
              <p>
                {CONFIG.poweredByText} ({CONFIG.udyamNo}). Clear, simple digital skill
                plans with dedicated video portals.
              </p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#tools">Tools Covered</a></li>
                <li><a href="#courses">Plans (₹0 – ₹599)</a></li>
                <li><a href="#refer">Refer &amp; Earn</a></li>
                <li><a href="#about">About DB 360</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4>Policies</h4>
              <ul className="footer-links">
                <li><a href="#terms">Terms &amp; Conditions</a></li>
                <li><a href="#refund">Refund Policy (5% Rule)</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#disclaimer">Disclaimer</a></li>
              </ul>
            </div>

            <div>
              <h4>Contact</h4>
              <ul className="footer-links">
                <li>
                  <a
                    href={`https://wa.me/${CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp: {CONFIG.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
                </li>
                <li>
                  <a
                    href={CONFIG.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    rammsgroups.in ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              Independent training brand — not affiliated with OpenAI, Canva, Google,
              or Anthropic.
            </p>
            <p>
              © {new Date().getFullYear()} {CONFIG.brandName} • {CONFIG.poweredByText}.
              All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent('Hello DB 360 Team, I need help with your courses.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact"
        aria-label="WhatsApp Support"
      >
        <ChatSvg />
        <span>WhatsApp</span>
      </a>

      {modalState && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalState(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close"
              onClick={() => setModalState(null)}
            >
              ×
            </button>

            {modalState.mode === 'enroll' ? (
              <>
                <h3>Enroll: {modalState.course.title}</h3>
                <p className="modal-price">
                  {modalState.course.price} • One-Time Payment
                </p>
                <div className="modal-tools">
                  {modalState.course.tools.map((tool) => (
                    <span key={tool} className="tool-pill">
                      {tool}
                    </span>
                  ))}
                </div>
                <p style={{ fontSize: '0.9rem', color: '#4b5c74' }}>
                  Online checkout (Razorpay) will connect directly here soon. For now,
                  message our official WhatsApp or email to enroll safely.
                </p>
                <div className="modal-actions">
                  <a
                    href={buildEnrollWaUrl(modalState.course)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-full"
                  >
                    Enroll via WhatsApp ↗
                  </a>
                  <a
                    href={`mailto:${CONFIG.email}?subject=${encodeURIComponent(`DB 360 Enrollment - ${modalState.course.title} (${modalState.course.price})`)}`}
                    className="btn btn-primary btn-full"
                  >
                    Email {CONFIG.email}
                  </a>
                </div>
                <p className="modal-fineprint">
                  No refund after more than 5% of course content is used. Official
                  payments only via RAMMS GROUPS.
                </p>
              </>
            ) : (
              <>
                <h3>Course Portal: {modalState.course.title}</h3>
                <p className="modal-price">
                  <LockSvg /> Dedicated Video Portal • Opening Soon
                </p>
                <p style={{ fontSize: '0.9rem', color: '#4b5c74' }}>
                  This portal link will connect to this button once ready. Message
                  our official WhatsApp below for help.
                </p>
                <div className="modal-actions">
                  <a
                    href={buildAccessWaUrl(modalState.course)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-full"
                  >
                    Request Access on WhatsApp ↗
                  </a>
                  <button
                    type="button"
                    className="btn btn-glass btn-full"
                    onClick={() => setModalState(null)}
                  >
                    Close
                  </button>
                </div>
                <p className="modal-fineprint">
                  Already enrolled? Keep your official payment receipt ready when
                  requesting portal access.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
