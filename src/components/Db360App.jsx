import React, { useEffect, useState } from 'react';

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
  lastUpdated: '24 December 2026',
  // Your PNG file inside public/ folder
  customLogoUrl: '/db360-logo.png',
  // Add Razorpay payment links later when ready:
  razorpayLinks: {
    demo0: '',
    starter149: '',
    creator299: '',
    complete599: '',
  },
  // Add your 3 separate locked course website URLs later when ready:
  courseAccessUrls: {
    demo0: '',
    starter149: '',
    creator299: '',
    complete599: '',
  },
};

const STATS = [
  { value: '4 Tools', label: 'ChatGPT, Canva, Gemini & Claude' },
  { value: '₹149 – ₹599', label: 'Simple One-Time Plans' },
  { value: 'Up to ₹195', label: 'Refer & Earn Per Sale' },
  { value: '5% / 5 Days', label: 'Clear Refund Rule' },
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
    accent: 'linear-gradient(135deg, #2563eb 0%, #6366f1 100%)',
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
    'Try our free overview first to see how the training works before choosing a paid plan.',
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
    bundleNote: 'Includes BOTH ₹149 + ₹299 Plans Free',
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
  { feature: 'Separate Locked Video Portal', demo: 'Soon', p149: 'Ready Soon', p299: 'Ready Soon', p599: 'Ready Soon' },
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
    desc: 'Complete a one-time payment only through official RAMMS GROUPS checkout links when live.',
  },
  {
    num: '03',
    title: 'Use Access Button',
    desc: 'After purchase, open the locked video portal for your plan using the Access Course button.',
  },
  {
    num: '04',
    title: 'Learn & Share',
    desc: 'Practice at your own pace on mobile or laptop, and join Refer & Earn on WhatsApp anytime.',
  },
];

const FAQS = [
  {
    q: 'If I buy the ₹599 plan, do I get the ₹149 and ₹299 plans too?',
    a: 'Yes. Buying the ₹599 Complete Plan includes full access to both the ₹149 ChatGPT plan and the ₹299 Creator plan along with the Claude module. Similarly, the ₹299 plan includes the ₹149 plan.',
  },
  {
    q: 'What is the Access Course button next to Enroll Now?',
    a: 'Each paid plan will have its own separate, locked course website with videos. Once live, enrolled learners will use the Access Course button to open their locked portal.',
  },
  {
    q: 'When am I NOT eligible for a refund?',
    a: 'No refund is given if you have viewed, opened, downloaded, or used more than 5% of the course content, or if the request is sent after 5 days (120 hours) from purchase.',
  },
  {
    q: 'Are paid AI subscriptions (ChatGPT Plus, Canva Pro, Claude Pro) included?',
    a: 'No. The fee is only for DB 360 learning content and guides. Paid subscriptions to third-party platforms are not included, and you can practice using their free tiers.',
  },
  {
    q: 'How does Refer & Earn work?',
    a: 'It is open to everyone. Message us on WhatsApp only to register and share DB 360 plans. You earn ₹49 on a ₹149 sale, ₹110 on a ₹299 sale, and ₹195 on a ₹599 sale after a confirmed, non-refunded payment.',
  },
  {
    q: 'How is DB 360 connected to RAMMS GROUPS?',
    a: 'DB 360 is powered by RAMMS GROUPS (MSME Udyam Reg: UDYAM-UP-70-0040454). Official billing, invoices, and support run through RAMMS GROUPS channels.',
  },
];

function DbLogoMark({ size = 44 }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (CONFIG.customLogoUrl && !imgFailed) {
    return (
      <img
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
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h8" />
        <path d="M8 13h5" />
      </svg>
    );
  }
  if (type === 'canva') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="18" height="14" x="3" y="5" rx="3" />
        <circle cx="8.5" cy="10" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
    );
  }
  if (type === 'gemini') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2 14.8 9.2 22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8Z" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  );
}

function CheckSvg() {
  return (
    <svg className="check-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

function ReferSection() {
  const buildReferWaUrl = (label = 'DB 360 Refer & Earn Program') => {
    const text = `Hello DB 360 Team, I want to join the Refer & Earn program (${label}). Please share my referral details.`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="section" id="refer">
      <div className="container">
        <div className="refer-shell reveal">
          <div className="section-head" style={{ marginBottom: '30px' }}>
            <span className="section-label">Open Program • WhatsApp Only</span>
            <h2>Refer &amp; Earn Commission</h2>
            <p>
              Open to everyone. Share DB 360 plans with friends or learners and earn a
              fixed commission on every confirmed, non-refunded sale. All referral
              registration and tracking happens only on WhatsApp.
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

          <div className="refer-bottom-bar">
            <p>
              <strong>Simple Rule:</strong> To join Refer &amp; Earn or check payouts,
              message us on WhatsApp only (no email or form needed). Commission applies
              only after a successful payment that does not go into a refund. Earnings
              depend on actual confirmed referrals.
            </p>
            <a
              href={buildReferWaUrl('All Plans')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              Message on WhatsApp ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Db360App({ pageMode = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalState, setModalState] = useState(null); // { mode: 'enroll' | 'access', course }
  const [openFaq, setOpenFaq] = useState(0);
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [jsReady, setJsReady] = useState(false);

  const isReferPage = pageMode === 'refer';

  useEffect(() => {
    setJsReady(true);

    const onScroll = () => {
      const top = window.scrollY || 0;
      setScrolled(top > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalState(null);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    onScroll();

    const elements = Array.from(document.querySelectorAll('.reveal'));
    let observer;

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: '0px 0px -16px 0px' }
      );
      elements.forEach((el) => observer.observe(el));
    } else {
      elements.forEach((el) => el.classList.add('is-visible'));
    }

    const safetyTimer = window.setTimeout(() => {
      elements.forEach((el) => el.classList.add('is-visible'));
    }, 1500);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(safetyTimer);
      if (observer) observer.disconnect();
    };
  }, []);

  const buildEnrollWaUrl = (course) => {
    const text = `Hello DB 360 Team, I want to enroll in ${course.title} (${course.price}). Please share the official payment link.`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildAccessWaUrl = (course) => {
    const text = `Hello DB 360 Team, I want access details for the locked ${course.title} (${course.price}) video portal.`;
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
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const homePrefix = isReferPage ? '/' : '';

  return (
    <div className={`app-shell ${jsReady ? 'js-ready' : ''}`}>
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <div className="bg-scene" aria-hidden="true">
        <div className="frost-orb orb-1" />
        <div className="frost-orb orb-2" />
        <div className="frost-orb orb-3" />
        <div className="frost-orb orb-4" />
        <div className="bg-dots" />
      </div>

      {/* Frosted White Sticky Navbar */}
      <div className="navbar-wrap">
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
          <a href={isReferPage ? '/' : '#top'} className="brand" aria-label="DB 360 Home">
            <DbLogoMark size={44} />
            <span className="brand-text">
              <span className="brand-title">{CONFIG.brandName}</span>
              <span className="brand-sub">{CONFIG.tagline}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            <a href={`${homePrefix}#tools`}>Tools</a>
            <a href={`${homePrefix}#courses`}>Plans</a>
            <a href={isReferPage ? '#refer' : '#refer'}>Refer &amp; Earn</a>
            <a href={`${homePrefix}#policies`}>Policies</a>
            <a href={`${homePrefix}#faq`}>FAQ</a>
            <a href={`${homePrefix}#contact`}>Contact</a>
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
            <a href={`${homePrefix}#contact`} className="btn btn-primary btn-sm btn-nav-contact">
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
            <a href={`${homePrefix}#tools`} onClick={() => setMenuOpen(false)}>AI Tools</a>
            <a href={`${homePrefix}#courses`} onClick={() => setMenuOpen(false)}>Plans (₹0 – ₹599)</a>
            <a href="#refer" onClick={() => setMenuOpen(false)}>Refer &amp; Earn</a>
            <a href={`${homePrefix}#roadmap`} onClick={() => setMenuOpen(false)}>How It Works</a>
            <a href={`${homePrefix}#about`} onClick={() => setMenuOpen(false)}>About DB 360</a>
            <a href={`${homePrefix}#terms`} onClick={() => setMenuOpen(false)}>Terms &amp; Conditions</a>
            <a href={`${homePrefix}#refund`} onClick={() => setMenuOpen(false)}>Refund Policy</a>
            <a href={`${homePrefix}#privacy`} onClick={() => setMenuOpen(false)}>Privacy Policy</a>
            <a href={`${homePrefix}#disclaimer`} onClick={() => setMenuOpen(false)}>Disclaimer</a>
            <a href={`${homePrefix}#faq`} onClick={() => setMenuOpen(false)}>FAQ</a>
            <a href={`${homePrefix}#contact`} className="btn btn-primary btn-full" onClick={() => setMenuOpen(false)}>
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
        {isReferPage ? (
          <div style={{ paddingTop: '28px', paddingBottom: '40px' }}>
            <ReferSection />
            <div className="container" style={{ textAlign: 'center', marginTop: '12px' }}>
              <a href="/" className="btn btn-glass">
                ← Back to DB 360 Home
              </a>
            </div>
          </div>
        ) : (
          <>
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
                    <span>Separate locked video portals</span>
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
                  <div key={s.value} className="stat-card reveal">
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* REDESIGNED Tools Section (Upgraded from 2nd Screenshot) */}
            <section className="section" id="tools">
              <div className="container">
                <div className="section-head reveal">
                  <span className="section-label">What You Learn</span>
                  <h2>Tools Covered in Our Courses</h2>
                  <p>
                    Clear, practical training on four everyday AI and design tools —
                    built in simple language for real results.
                  </p>
                </div>

                <div className="tools-grid">
                  {TOOLS_INFO.map((tool) => (
                    <article
                      key={tool.key}
                      className="tool-card reveal"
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
                <div className="section-head reveal">
                  <span className="section-label">Simple Pricing</span>
                  <h2>Choose Your Plan</h2>
                  <p>
                    One-time payment with no hidden fees. Buy the ₹599 Complete Plan
                    and get both the ₹149 and ₹299 plans included free.
                  </p>
                </div>

                <div className="demo-banner reveal">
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
                  {COURSES.map((course) => (
                    <article
                      key={course.id}
                      className={`course-card reveal ${course.cardStyle}`}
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

                      <div className="course-btn-group">
                        <button
                          type="button"
                          className={`btn ${
                            course.cardStyle === 'popular' ? 'btn-primary' : 'btn-ink'
                          }`}
                          onClick={() => handleEnrollClick(course)}
                        >
                          Enroll Now
                        </button>
                        <button
                          type="button"
                          className="btn btn-glass"
                          onClick={() => handleAccessClick(course)}
                        >
                          <LockSvg /> Access
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Comparison Table */}
                <div className="compare-wrap reveal">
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

                <p className="course-note reveal">
                  <strong>Note:</strong> Paid third-party subscriptions (ChatGPT Plus,
                  Canva Pro, Gemini Advanced, Claude Pro) are not included in any plan.
                  Each paid plan will unlock on its own separate video portal using the
                  Access button after purchase.
                </p>
              </div>
            </section>

            {/* DEDICATED REFER & EARN SECTION (WhatsApp Only) */}
            <ReferSection />

            {/* 4-Step Process */}
            <section className="section" id="roadmap">
              <div className="container">
                <div className="section-head reveal">
                  <span className="section-label">How It Works</span>
                  <h2>Four Simple Steps</h2>
                  <p>Easy enrollment, locked course portals, and clear billing.</p>
                </div>

                <div className="steps-grid">
                  {STEPS.map((step) => (
                    <div key={step.num} className="step-card reveal">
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
                <div className="section-head reveal">
                  <span className="section-label">About DB 360</span>
                  <h2>Simple Learning, {CONFIG.poweredByText}</h2>
                  <p>
                    DB 360 focuses on easy, practical digital training with official
                    billing and support powered by RAMMS GROUPS.
                  </p>
                </div>

                <div className="info-grid-3">
                  <div className="glass-box reveal">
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

                  <div className="glass-box reveal">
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

                  <div className="glass-box reveal">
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

            {/* Contact Us (Direct RAMMS GROUPS Channels — No Form / No Sheets Here) */}
            <section className="section" id="contact">
              <div className="container">
                <div className="section-head reveal">
                  <span className="section-label">Support</span>
                  <h2>Contact Us</h2>
                  <p>
                    Use the official channels below for course help, payment checks, or
                    refund requests. For online inquiries, please use RAMMS GROUPS
                    directly.
                  </p>
                </div>

                <div className="contact-cards-grid">
                  <div className="contact-glass-card reveal">
                    <small>Official WhatsApp &amp; Phone</small>
                    <strong>{CONFIG.whatsappDisplay}</strong>
                    <p>
                      Fastest way for enrollment help, locked portal access, and
                      Refer &amp; Earn registration.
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

                  <div className="contact-glass-card reveal">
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

                  <div className="contact-glass-card reveal">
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
                <div className="section-head reveal">
                  <span className="section-label">FAQ</span>
                  <h2>Common Questions</h2>
                </div>

                <div className="faq-list">
                  {FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.q} className={`faq-item reveal ${isOpen ? 'open' : ''}`}>
                        <button
                          type="button"
                          className="faq-trigger"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        >
                          <span>{faq.q}</span>
                          <span className="faq-icon" aria-hidden="true">+</span>
                        </button>
                        <div className="faq-collapse">
                          <div className="faq-collapse-inner">
                            <div className="faq-answer">{faq.a}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Policies Navigation */}
            <section className="policy-nav-bar" id="policies">
              <div className="container">
                <div className="section-head reveal" style={{ marginBottom: '22px' }}>
                  <span className="section-label">Policies</span>
                  <h2>Terms, Refund, Privacy &amp; Disclaimer</h2>
                  <p>Please read these clear rules before enrolling.</p>
                </div>
                <div className="policy-tabs reveal">
                  <a href="#terms" className="policy-tab">Terms &amp; Conditions</a>
                  <a href="#refund" className="policy-tab">Refund Policy</a>
                  <a href="#privacy" className="policy-tab">Privacy Policy</a>
                  <a href="#disclaimer" className="policy-tab">Disclaimer</a>
                </div>
              </div>
            </section>

            {/* Section 01: Terms & Conditions */}
            <section className="policy-section" id="terms">
              <div className="container">
                <div className="policy-wrapper reveal">
                  <div className="policy-header">
                    <div>
                      <span className="section-label">Section 01</span>
                      <h2>Terms &amp; Conditions</h2>
                    </div>
                    <span className="policy-meta">Updated: {CONFIG.lastUpdated}</span>
                  </div>

                  <div className="policy-grid">
                    <div className="policy-clause">
                      <h3>1. About These Terms</h3>
                      <p>
                        By using this website or buying any DB 360 plan, you agree to
                        these terms. DB 360 is powered by {CONFIG.companyName} (MSME
                        Udyam Reg: {CONFIG.udyamNo}).
                      </p>
                    </div>
                    <div className="policy-clause">
                      <h3>2. Course Plans &amp; Bundles</h3>
                      <p>
                        We offer digital learning plans at ₹0 (Demo), ₹149, ₹299, and
                        ₹599. The ₹299 plan includes the ₹149 plan, and the ₹599 plan
                        includes both the ₹149 and ₹299 plans.
                      </p>
                    </div>
                    <div className="policy-clause">
                      <h3>3. One-Time Official Payments</h3>
                      <p>
                        All prices are one-time fees with no monthly auto-pay. Pay only
                        through official {CONFIG.companyName} invoices or approved
                        checkout links on <strong>rammsgroups.in</strong>. Personal UPI
                        or cash transfers are not valid.
                      </p>
                    </div>
                    <div className="policy-clause">
                      <h3>4. Age &amp; Correct Details</h3>
                      <p>
                        Please share accurate name, phone, and email details when
                        enrolling. Learners under 18 should join and pay only with the
                        approval of a legal guardian or family adult.
                      </p>
                    </div>
                    <div className="policy-clause">
                      <h3>5. Personal Use Only (No Resale)</h3>
                      <p>
                        Course videos, PDFs, and notes inside the locked portals are
                        for one buyer&apos;s personal learning only. Sharing logins,
                        copying, recording for resale, or posting paid content online
                        is not allowed.
                      </p>
                    </div>
                    <div className="policy-clause">
                      <h3>6. Refer &amp; Earn Terms</h3>
                      <p>
                        Refer &amp; Earn payouts (₹49 on ₹149, ₹110 on ₹299, ₹195 on
                        ₹599) apply only after a verified, non-refunded sale. Self-abuse
                        or fake referrals will cancel commission eligibility.
                      </p>
                    </div>
                    <div className="policy-clause">
                      <h3>7. Access Suspension</h3>
                      <p>
                        We may pause or remove portal access if fraud, login sharing,
                        reselling, abusive behavior, or policy misuse is found.
                      </p>
                    </div>
                    <div className="policy-clause">
                      <h3>8. Changes &amp; Disputes</h3>
                      <p>
                        We may update course lessons or these terms when tools change.
                        These terms follow Indian law. For any issue, email{' '}
                        <strong>{CONFIG.email}</strong> first so we can try to solve it
                        fairly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 02: Refund Policy (Including Strict 5% Usage Rule) */}
            <section className="policy-section" id="refund">
              <div className="container">
                <div className="policy-wrapper reveal">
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
                        <li>• Login sharing, content copying, or unverified personal UPI payments.</li>
                      </ul>
                    </div>

                    <div className="policy-clause">
                      <h3>How to Ask for a Refund</h3>
                      <p>
                        Send an email to <strong>{CONFIG.email}</strong> with the
                        subject <em>&ldquo;DB 360 Refund Request&rdquo;</em> and share:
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
                        Approved refunds are typically sent within 2 working days and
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
                <div className="policy-wrapper reveal">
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
                        360 never sees or stores your card CVV, bank password, or UPI
                        PIN.
                      </p>
                    </div>
                    <div className="policy-clause">
                      <h3>3. How We Use Your Details</h3>
                      <ul>
                        <li>• Giving access to your locked course portal</li>
                        <li>• Sending receipts and checking refund requests</li>
                        <li>• Handling Refer &amp; Earn tracking on WhatsApp</li>
                        <li>• Stopping duplicate orders and fraud</li>
                      </ul>
                    </div>
                    <div className="policy-clause">
                      <h3>4. Website Services &amp; Links</h3>
                      <p>
                        This site does not store online inquiry forms here. External
                        tools like Vercel hosting, Google Fonts, WhatsApp, and payment
                        gateways follow their own privacy rules.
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
            <section className="policy-section" id="disclaimer" style={{ paddingBottom: '68px' }}>
              <div className="container">
                <div className="policy-wrapper reveal">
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
                    <strong>Fraud Safety Alert:</strong> DB 360 and {CONFIG.companyName}{' '}
                    charge no job application or joining fees. Do not pay unverified
                    third-party websites or personal accounts. Verify everything only on{' '}
                    <strong>https://rammsgroups.in</strong>,{' '}
                    <strong>{CONFIG.email}</strong>, or{' '}
                    <strong>{CONFIG.whatsappDisplay}</strong>.
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand-row">
                <DbLogoMark size={40} />
                <h4>
                  {CONFIG.brandName} — {CONFIG.tagline}
                </h4>
              </div>
              <p>
                {CONFIG.poweredByText} ({CONFIG.udyamNo}). Clear, simple digital skill
                plans with locked video portals.
              </p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><a href={`${homePrefix}#tools`}>Tools Covered</a></li>
                <li><a href={`${homePrefix}#courses`}>Plans (₹0 – ₹599)</a></li>
                <li><a href="#refer">Refer &amp; Earn</a></li>
                <li><a href={`${homePrefix}#about`}>About DB 360</a></li>
                <li><a href={`${homePrefix}#faq`}>FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4>Policies</h4>
              <ul className="footer-links">
                <li><a href={`${homePrefix}#terms`}>Terms &amp; Conditions</a></li>
                <li><a href={`${homePrefix}#refund`}>Refund Policy (5% Rule)</a></li>
                <li><a href={`${homePrefix}#privacy`}>Privacy Policy</a></li>
                <li><a href={`${homePrefix}#disclaimer`}>Disclaimer</a></li>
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
              Standard launch terms shown above; consider legal review before major
              commercial expansion. Independent brand — not affiliated with OpenAI,
              Canva, Google, or Anthropic.
            </p>
            <p>
              © {new Date().getFullYear()} {CONFIG.brandName} • {CONFIG.poweredByText}.
              All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Contact Button */}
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

      {/* Enroll / Locked Access Modal */}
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
                <h3>Locked Portal: {modalState.course.title}</h3>
                <p className="modal-price">
                  <LockSvg /> Separate Video Website • Opening Soon
                </p>
                <p style={{ fontSize: '0.9rem', color: '#4b5c74' }}>
                  Each DB 360 plan has its own locked course website with videos. That
                  portal link will connect to this Access button once launched.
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
