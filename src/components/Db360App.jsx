import React, { useEffect, useState } from 'react';

const CONFIG = {
  brandName: 'DB 360',
  tagline: 'AI & Digital Skills',
  parentLabel: 'Parent',
  parentName: 'RAMMS GROUPS',
  parentUrl: 'https://rammsgroups.in',
  udyamNo: 'UDYAM-UP-70-0040454',
  email: 'info@rammsgroups.in',
  whatsappDisplay: '+91 91237 42511',
  whatsappNumber: '919123742511',
  lastUpdated: '24 December 2026',
  // Uploaded inside public/ folder (change extension if .jpg or .webp)
  customLogoUrl: '/db360-logo.png',
  // Paste official Razorpay checkout links here when active
  razorpayLinks: {
    demo0: '',
    starter99: '',
    creator199: '',
    complete299: '',
  },
};

const STATS = [
  { value: '4 Platforms', label: 'ChatGPT, Canva, Gemini & Claude' },
  { value: '₹0 – ₹299', label: 'Transparent One-Time Pricing' },
  { value: '5 Days', label: '120-Hour Refund Policy' },
  { value: 'Verified', label: 'Official Billing via Parent Entity' },
];

const TOOLS_INFO = [
  {
    code: 'GPT',
    name: 'ChatGPT',
    tier: '₹99+ Plans',
    desc: 'Structured prompting techniques, research summaries, formal correspondence, and daily productivity workflows.',
  },
  {
    code: 'CNV',
    name: 'Canva',
    tier: '₹199+ Plans',
    desc: 'Professional presentations, marketing creatives, social graphics, thumbnails, and brand-consistent layouts.',
  },
  {
    code: 'GMN',
    name: 'Gemini',
    tier: '₹199+ Plans',
    desc: 'Rapid information synthesis, document drafting, ideation frameworks, and workspace productivity workflows.',
  },
  {
    code: 'CLD',
    name: 'Claude',
    tier: '₹299 Plan',
    desc: 'Long-form business documentation, structured proposals, analytical drafting, and technical code prototyping.',
  },
];

const DEMO_PACK = {
  id: 'demo0',
  tier: 'Complimentary Access',
  title: 'Introductory AI Overview Demo',
  price: '₹0',
  tools: ['AI Fundamentals', 'Curriculum Roadmap', 'Sample Module'],
  summary:
    'Preview the learning structure and practical use cases at no cost prior to enrolling in a paid program.',
};

const COURSES = [
  {
    id: 'starter99',
    tier: 'Foundation Plan',
    title: 'ChatGPT Essentials',
    price: '₹99',
    tools: ['ChatGPT'],
    bestFor: 'Students & First-Time AI Learners',
    popular: false,
    features: [
      'Structured prompting fundamentals for accurate outputs',
      'Academic research, note summarization, and drafting workflows',
      'Professional emails, profiles, and business communication',
      'Practical exercises compatible with mobile and desktop',
    ],
  },
  {
    id: 'creator199',
    tier: 'Professional Plan',
    title: 'ChatGPT + Canva + Gemini',
    price: '₹199',
    tools: ['ChatGPT', 'Canva', 'Gemini'],
    bestFor: 'Creators, Freelancers & Small Enterprises',
    popular: true,
    features: [
      'All modules included in the ₹99 Foundation Plan',
      'Canva workflows for decks, posters, banners, and social assets',
      'Gemini for rapid research synthesis and content planning',
      'Integrated text-and-design workflow for faster delivery',
    ],
  },
  {
    id: 'complete299',
    tier: 'Comprehensive Plan',
    title: 'ChatGPT + Canva + Gemini + Claude',
    price: '₹299',
    tools: ['ChatGPT', 'Canva', 'Gemini', 'Claude'],
    bestFor: 'Advanced Learners & Digital Service Providers',
    popular: false,
    features: [
      'All modules included in the ₹199 Professional Plan',
      'Claude for long-form reports, SOPs, and client proposals',
      'Structured drafting for web layouts and coding workflows',
      'Complete four-platform operational productivity framework',
    ],
  },
];

const COMPARE_ROWS = [
  { feature: 'ChatGPT Prompting & Productivity', demo: 'Overview', p99: '✓', p199: '✓', p299: '✓' },
  { feature: 'Canva Visual & Deck Workflows', demo: '—', p99: '—', p199: '✓', p299: '✓' },
  { feature: 'Gemini Research & Drafting', demo: '—', p99: '—', p199: '✓', p299: '✓' },
  { feature: 'Claude Documentation & Prototyping', demo: '—', p99: '—', p199: '—', p299: '✓' },
  { feature: 'Mobile & Desktop Compatibility', demo: '✓', p99: '✓', p199: '✓', p299: '✓' },
  { feature: 'Official Payment Receipt & Support', demo: '—', p99: '✓', p199: '✓', p299: '✓' },
  { feature: '5-Day (120-Hour) Refund Eligibility', demo: 'Free', p99: '✓', p199: '✓', p299: '✓' },
  { feature: 'Third-Party Paid Subscriptions Included', demo: 'No', p99: 'No', p199: 'No', p299: 'No' },
];

const STEPS = [
  {
    num: '01',
    title: 'Select a Program',
    desc: 'Start with the complimentary ₹0 demo or select the ₹99, ₹199, or ₹299 plan aligned with your goals.',
  },
  {
    num: '02',
    title: 'Complete Official Checkout',
    desc: 'Pay strictly through verified invoices or checkout links issued by RAMMS GROUPS. Unverified transfers are not accepted.',
  },
  {
    num: '03',
    title: 'Receive Access Credentials',
    desc: 'Upon payment confirmation, course access instructions are delivered to your registered email or WhatsApp contact.',
  },
  {
    num: '04',
    title: 'Implement at Your Pace',
    desc: 'Review modules on mobile or desktop and apply structured workflows directly to academic or business tasks.',
  },
];

const FAQS = [
  {
    q: 'Are paid subscriptions (ChatGPT Plus, Canva Pro, Claude Pro) included in the course fee?',
    a: 'No. Enrollment covers instructional training and workflow guidance only. Paid subscriptions to third-party software platforms are not included; learners can practice using standard free tiers.',
  },
  {
    q: 'Can these programs be completed using a smartphone?',
    a: 'Yes. All modules and recommended exercises are structured to be accessible and practical on both mobile devices and desktop computers.',
  },
  {
    q: 'Is the course fee a one-time payment or a recurring subscription?',
    a: 'All listed prices (₹99, ₹199, and ₹299) are strictly one-time enrollment fees. There are no recurring billing cycles or automatic renewals.',
  },
  {
    q: 'What is the refund policy and processing timeline?',
    a: 'Eligible refund requests may be submitted within 5 days (120 hours) of purchase via info@rammsgroups.in with valid payment proof. Approved refunds are typically initiated within 2 business days and generally reflect within 5–7 business days depending on your bank or payment gateway.',
  },
  {
    q: 'What is the relationship between DB 360 and RAMMS GROUPS?',
    a: 'DB 360 is an independent digital education brand operating under its parent organization, RAMMS GROUPS (MSME Udyam Reg: UDYAM-UP-70-0040454). Official billing, invoicing, and policy governance are handled through verified RAMMS GROUPS channels.',
  },
  {
    q: 'Does DB 360 charge application fees or promise guaranteed income?',
    a: 'No. We do not charge job application or registration fees, and we make no guarantee of income, client acquisition, or employment placement. Always verify communications against official domains and contact channels.',
  },
];

function DbLogoMark({ size = 40 }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (CONFIG.customLogoUrl && !imgFailed) {
    return (
      <img
        src={CONFIG.customLogoUrl}
        alt={`${CONFIG.brandName} Logo`}
        width={size}
        height={size}
        className="brand-logo-img"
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
      <rect width="64" height="64" rx="16" fill="#0f2964" />
      <path
        d="M54.2 26 A23 23 0 1 1 43.5 12.1"
        stroke="#38bdf8"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle cx="50.3" cy="18" r="3.3" fill="#ffffff" />
      <path
        d="M18 22.5 L22.5 22.5 C28 22.5 30 26.2 30 32 C30 37.8 28 41.5 22.5 41.5 L18 41.5 Z"
        stroke="#ffffff"
        strokeWidth="3.7"
        strokeLinejoin="round"
      />
      <path
        d="M34.5 41.5 L34.5 22.5 L40.2 22.5 C43.8 22.5 45.2 24.6 45.2 27.1 C45.2 29.6 43.6 31.6 40 31.6 L34.5 31.6 M40.2 31.6 C44.6 31.6 46.5 33.8 46.5 36.6 C46.5 39.5 44.5 41.5 40.6 41.5 L34.5 41.5"
        stroke="#38bdf8"
        strokeWidth="3.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [jsReady, setJsReady] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    topic: 'Program Inquiry (₹99 / ₹199 / ₹299)',
    message: '',
  });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setJsReady(true);

    const onScroll = () => {
      const top = window.scrollY || 0;
      setScrolled(top > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0;
      setScrollPct(pct);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCourse(null);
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
        { threshold: 0.04, rootMargin: '0px 0px -18px 0px' }
      );
      elements.forEach((el) => observer.observe(el));
    } else {
      elements.forEach((el) => el.classList.add('is-visible'));
    }

    const safetyTimer = window.setTimeout(() => {
      elements.forEach((el) => el.classList.add('is-visible'));
    }, 1600);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(safetyTimer);
      if (observer) observer.disconnect();
    };
  }, []);

  const buildCourseWhatsAppUrl = (course) => {
    const text = `Hello ${CONFIG.brandName} Team, I would like enrollment details for ${course.title} (${course.price}). Kindly share the official checkout instructions.`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildCourseMailUrl = (course) => {
    const subject = `${CONFIG.brandName} Enrollment Inquiry - ${course.title} (${course.price})`;
    const body = `Hello ${CONFIG.brandName} Team,\n\nI would like to enroll in ${course.title} (${course.price}).\nKindly share the official payment link and course access procedure.\n\nFull Name:\nCity:\nContact Number:`;
    return `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleEnrollClick = (course) => {
    const directLink = CONFIG.razorpayLinks[course.id];
    if (directLink) {
      window.open(directLink, '_blank', 'noopener,noreferrer');
      return;
    }
    setSelectedCourse(course);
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

  const handleFormChange = (e) => {
    setFormError('');
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const sendContactWhatsApp = () => {
    if (!formData.name.trim() || !formData.message.trim()) {
      setFormError('Please provide both your name and message before proceeding.');
      return;
    }
    const text = [
      `Hello ${CONFIG.brandName} Team,`,
      `Name: ${formData.name.trim()}`,
      formData.contact.trim() ? `Phone/City: ${formData.contact.trim()}` : null,
      `Subject: ${formData.topic}`,
      `Message: ${formData.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(
      `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const sendContactEmail = () => {
    if (!formData.name.trim() || !formData.message.trim()) {
      setFormError('Please provide both your name and message before proceeding.');
      return;
    }
    const subject = `${CONFIG.brandName} Inquiry - ${formData.topic}`;
    const body = [
      `Name: ${formData.name.trim()}`,
      `Phone/City: ${formData.contact.trim() || 'Not provided'}`,
      `Subject: ${formData.topic}`,
      '',
      formData.message.trim(),
    ].join('\n');
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className={`app-shell ${jsReady ? 'js-ready' : ''}`}>
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <div className="bg-scene" aria-hidden="true" />

      {/* Sticky White Frosted Glass Navigation */}
      <div className="navbar-wrap">
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
          <a href="#top" className="brand" aria-label={`${CONFIG.brandName} Home`}>
            <DbLogoMark size={40} />
            <span className="brand-text">
              <span className="brand-title">{CONFIG.brandName}</span>
              <span className="brand-sub">{CONFIG.tagline}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            <a href="#courses">Programs</a>
            <a href="#roadmap">Process</a>
            <a href="#about">About</a>
            <a href="#policies">Policies</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a
              href={CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm btn-parent"
            >
              {CONFIG.parentLabel}: {CONFIG.parentName} ↗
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
            <a href="#tools" onClick={() => setMenuOpen(false)}>AI Platforms</a>
            <a href="#courses" onClick={() => setMenuOpen(false)}>Programs (₹0 – ₹299)</a>
            <a href="#roadmap" onClick={() => setMenuOpen(false)}>Enrollment Process</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About {CONFIG.brandName}</a>
            <a href="#terms" onClick={() => setMenuOpen(false)}>Terms &amp; Conditions</a>
            <a href="#refund" onClick={() => setMenuOpen(false)}>Refund Policy</a>
            <a href="#privacy" onClick={() => setMenuOpen(false)}>Privacy Policy</a>
            <a href="#disclaimer" onClick={() => setMenuOpen(false)}>Disclaimer</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <a href="#contact" className="btn btn-primary btn-full" onClick={() => setMenuOpen(false)}>
              Contact Us
            </a>
            <a
              href={CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-full"
            >
              {CONFIG.parentLabel} Website ↗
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
                {CONFIG.brandName} • {CONFIG.parentLabel}: {CONFIG.parentName}
              </div>

              <h1 className="hero-title">
                Practical <span className="text-accent">AI &amp; Digital Productivity</span> Programs
              </h1>

              <p className="hero-desc">
                Structured, accessible training on ChatGPT, Canva, Gemini, and Claude
                designed for students, professionals, and emerging businesses.
                Start with a complimentary overview or enroll in one-time plans from ₹99 to ₹299.
              </p>

              <div className="hero-cta">
                <a href="#courses" className="btn btn-primary">
                  View Programs
                </a>
                <a href="#contact" className="btn btn-sky">
                  Contact Us
                </a>
                <a
                  href={CONFIG.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  {CONFIG.parentLabel} Site ↗
                </a>
              </div>

              <div className="trust-row">
                <span className="trust-chip">MSME: {CONFIG.udyamNo}</span>
                <span className="trust-chip">5-Day Refund Window</span>
                <span className="trust-chip">One-Time Enrollment Fee</span>
                <span className="trust-chip">Mobile &amp; Desktop Ready</span>
              </div>
            </div>

            <aside className="glass-stack-card" aria-label="Program Tiers Overview">
              <div className="stack-head">
                <span>
                  <span className="stack-dot" />
                  {CONFIG.brandName} Learning Path
                </span>
                <span>Official Catalog</span>
              </div>

              <div className="stack-rows">
                <div className="stack-row">
                  <div>
                    <strong>Introductory Demo</strong>
                    <small>Overview &amp; AI Roadmap</small>
                  </div>
                  <span className="stack-price">₹0</span>
                </div>
                <div className="stack-row">
                  <div>
                    <strong>Foundation Plan</strong>
                    <small>ChatGPT</small>
                  </div>
                  <span className="stack-price">₹99</span>
                </div>
                <div className="stack-row active">
                  <div>
                    <strong>Professional Plan ★</strong>
                    <small>ChatGPT + Canva + Gemini</small>
                  </div>
                  <span className="stack-price">₹199</span>
                </div>
                <div className="stack-row">
                  <div>
                    <strong>Comprehensive Plan</strong>
                    <small>ChatGPT + Canva + Gemini + Claude</small>
                  </div>
                  <span className="stack-price">₹299</span>
                </div>
              </div>

              <div className="stack-foot">
                <span>Official billing: rammsgroups.in</span>
                <a href="#courses" style={{ color: '#1e40af', fontWeight: 700 }}>
                  Explore plans →
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Key Highlights Strip */}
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

        {/* Platforms Covered */}
        <section className="section section-alt" id="tools">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">Curriculum Scope</span>
              <h2>Four Core Digital Platforms</h2>
              <p>
                Focused, workflow-oriented modules covering the primary AI and design
                platforms used across academic, creative, and business environments.
              </p>
            </div>

            <div className="tools-grid">
              {TOOLS_INFO.map((tool) => (
                <article key={tool.name} className="tool-card reveal">
                  <div className="tool-badge-icon">{tool.code}</div>
                  <span className="tool-tier-tag">{tool.tier}</span>
                  <h3>{tool.name}</h3>
                  <p>{tool.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Programs & Pricing */}
        <section className="section" id="courses">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">Enrollment Plans</span>
              <h2>Select Your {CONFIG.brandName} Program</h2>
              <p>
                Transparent one-time pricing with clear deliverables and zero recurring charges.
                Begin with the complimentary demo or select a structured track below.
              </p>
            </div>

            <div className="demo-banner reveal">
              <div className="demo-copy">
                <span className="demo-tag">₹0 • Complimentary Demo</span>
                <h3>Start With the Introductory AI Overview</h3>
                <p>{DEMO_PACK.summary}</p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleEnrollClick(DEMO_PACK)}
              >
                Access Free Demo
              </button>
            </div>

            <div className="courses-grid">
              {COURSES.map((course) => (
                <article
                  key={course.id}
                  className={`course-card reveal ${course.popular ? 'popular' : ''}`}
                >
                  {course.popular && (
                    <span className="badge-popular">Most Selected</span>
                  )}

                  <span className="tier-name">{course.tier}</span>
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-best">{course.bestFor}</p>

                  <div className="price-row">
                    <span className="price">{course.price}</span>
                    <span className="price-note">one-time fee</span>
                  </div>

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

                  <button
                    type="button"
                    className={`btn btn-full ${
                      course.popular ? 'btn-primary' : 'btn-outline'
                    }`}
                    onClick={() => handleEnrollClick(course)}
                  >
                    Enroll Now • {course.price}
                  </button>
                </article>
              ))}
            </div>

            {/* Feature Comparison Matrix */}
            <div className="compare-wrap reveal">
              <table className="compare-table" aria-label="Program Comparison Matrix">
                <thead>
                  <tr>
                    <th>Program Inclusions</th>
                    <th>₹0 Demo</th>
                    <th>₹99 Foundation</th>
                    <th className="highlight-col">₹199 Professional ★</th>
                    <th>₹299 Comprehensive</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td>{row.feature}</td>
                      <td>{row.demo}</td>
                      <td className={row.p99 === '✓' ? 'tbl-yes' : 'tbl-no'}>{row.p99}</td>
                      <td className={`highlight-col ${row.p199 === '✓' ? 'tbl-yes' : 'tbl-no'}`}>{row.p199}</td>
                      <td className={row.p299 === '✓' ? 'tbl-yes' : 'tbl-no'}>{row.p299}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="course-note reveal">
              <strong>Disclosure:</strong> Third-party paid software subscriptions
              (ChatGPT Plus, Canva Pro, Gemini Advanced, Claude Pro) are excluded from
              all enrollment fees. {CONFIG.brandName} provides structured training
              materials only and makes no income or job placement guarantees.
            </p>
          </div>
        </section>

        {/* Enrollment Process */}
        <section className="section section-alt" id="roadmap">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">Enrollment Process</span>
              <h2>Four-Step Onboarding Workflow</h2>
              <p>
                Straightforward enrollment backed by documented billing, verified support,
                and zero hidden subscription mandates.
              </p>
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

        {/* About Brand, Governance & Awareness */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">About {CONFIG.brandName}</span>
              <h2>Structured Skill Education With Transparent Governance</h2>
              <p>
                {CONFIG.brandName} delivers practical digital literacy programs under
                the compliance, invoicing, and support framework of its parent organization.
              </p>
            </div>

            <div className="info-grid-3">
              <div className="glass-box reveal">
                <div className="box-icon">
                  <UsersSvg />
                </div>
                <h3>Designed For Learners</h3>
                <p>
                  No prior programming background is required. Modules focus on
                  actionable execution across everyday academic and commercial tasks.
                </p>
                <ul className="mini-list">
                  <li>• Students &amp; academic researchers</li>
                  <li>• Independent creators &amp; freelancers</li>
                  <li>• Small businesses &amp; local enterprises</li>
                  <li>• Professionals adopting AI workflows</li>
                </ul>
              </div>

              <div className="glass-box reveal">
                <div className="box-icon">
                  <ShieldSvg />
                </div>
                <h3>Verified Corporate Framework</h3>
                <p>
                  All payments, receipts, and formal inquiries are processed strictly
                  through verified corporate channels for accountability.
                </p>
                <ul className="mini-list">
                  <li>• Brand: <strong>{CONFIG.brandName}</strong></li>
                  <li>• {CONFIG.parentLabel}: <strong>{CONFIG.parentName}</strong></li>
                  <li>• MSME Reg: <strong>{CONFIG.udyamNo}</strong></li>
                  <li>• Official Email: <strong>{CONFIG.email}</strong></li>
                </ul>
              </div>

              <div className="glass-box reveal">
                <div className="box-icon">
                  <PlaySvg />
                </div>
                <h3>Open Educational Resources</h3>
                <p>
                  Alongside paid skill programs, {CONFIG.brandName} publishes
                  public awareness content covering emerging digital and safety topics.
                </p>
                <ul className="mini-list">
                  <li>• Introductory AI usage briefings</li>
                  <li>• General cyber insurance awareness</li>
                  <li>• General fire insurance awareness</li>
                  <li>• Informational only (not licensed advice)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us */}
        <section className="section section-alt" id="contact">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">Support &amp; Inquiries</span>
              <h2>Contact {CONFIG.brandName}</h2>
              <p>
                Reach out through our verified channels for program details, payment
                verification, invoice requests, or refund assistance.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-panel reveal">
                <h3>Official Contact Channels</h3>
                <p>
                  Do not remit fees to unverified personal accounts. Conduct all
                  transactions and inquiries exclusively through the channels listed below.
                </p>

                <div className="contact-item">
                  <div>
                    <small>Official Email</small>
                    <strong>{CONFIG.email}</strong>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <div className="contact-item">
                  <div>
                    <small>Official Phone / WhatsApp</small>
                    <strong>{CONFIG.whatsappDisplay}</strong>
                  </div>
                  <a
                    href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hello ${CONFIG.brandName} Team, I have an inquiry regarding your programs.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-btn"
                  >
                    Message ↗
                  </a>
                </div>

                <div className="contact-item">
                  <div>
                    <small>{CONFIG.parentLabel} Website</small>
                    <strong>{CONFIG.parentName} (rammsgroups.in)</strong>
                  </div>
                  <a
                    href={CONFIG.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-btn"
                  >
                    Visit ↗
                  </a>
                </div>

                <div className="contact-item">
                  <div>
                    <small>Company &amp; Registration</small>
                    <strong>{CONFIG.brandName} • {CONFIG.udyamNo}</strong>
                  </div>
                </div>
              </div>

              <form
                className="contact-form-card reveal"
                onSubmit={(e) => e.preventDefault()}
              >
                <h3>Submit an Inquiry</h3>
                <p>
                  Complete the fields below and select your preferred communication
                  channel. Messages are sent only upon your explicit action.
                </p>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="db-name">Full Name *</label>
                    <input
                      id="db-name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleFormChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="db-contact">Phone / City</label>
                    <input
                      id="db-contact"
                      name="contact"
                      type="text"
                      placeholder="e.g. +91 9XXXXXXXXX / City"
                      value={formData.contact}
                      onChange={handleFormChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="db-topic">Inquiry Category</label>
                  <select
                    id="db-topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleFormChange}
                  >
                    <option>₹0 Complimentary Demo Access</option>
                    <option>Program Inquiry (₹99 / ₹199 / ₹299)</option>
                    <option>Invoice / Payment Verification</option>
                    <option>Refund Request (Within 5 Days)</option>
                    <option>Privacy / Data Request</option>
                    <option>Institutional / Business Inquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="db-message">Message *</label>
                  <textarea
                    id="db-message"
                    name="message"
                    placeholder="Briefly describe your question, order reference, or program requirement..."
                    value={formData.message}
                    onChange={handleFormChange}
                  />
                </div>

                {formError && <div className="form-error">{formError}</div>}

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-sky"
                    onClick={sendContactWhatsApp}
                  >
                    Send via WhatsApp ↗
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={sendContactEmail}
                  >
                    Send via Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="section" id="faq">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">FAQ</span>
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="faq-list">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`faq-item reveal ${isOpen ? 'open' : ''}`}
                  >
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

        {/* Legal & Policies Navigation Bar */}
        <section className="policy-nav-bar section-alt" id="policies">
          <div className="container">
            <div className="section-head reveal" style={{ marginBottom: '22px' }}>
              <span className="section-label">Governance &amp; Compliance</span>
              <h2>Official Policies &amp; Legal Disclosures</h2>
              <p>
                Review each policy section carefully before enrolling in any{' '}
                {CONFIG.brandName} program.
              </p>
            </div>
            <div className="policy-tabs reveal">
              <a href="#terms" className="policy-tab">Terms &amp; Conditions</a>
              <a href="#refund" className="policy-tab">Refund Policy</a>
              <a href="#privacy" className="policy-tab">Privacy Policy</a>
              <a href="#disclaimer" className="policy-tab">Disclaimer</a>
            </div>
          </div>
        </section>

        {/* SECTION 01: Terms & Conditions */}
        <section className="policy-section section-alt" id="terms">
          <div className="container">
            <div className="policy-wrapper reveal">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 01 • Legal</span>
                  <h2>Terms &amp; Conditions</h2>
                </div>
                <span className="policy-meta">Effective: {CONFIG.lastUpdated}</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause">
                  <h3>1. Acceptance &amp; Entity Scope</h3>
                  <p>
                    By accessing this website or purchasing any {CONFIG.brandName} program,
                    you agree to these Terms &amp; Conditions. {CONFIG.brandName} operates
                    under its {CONFIG.parentLabel.toLowerCase()} organization,{' '}
                    {CONFIG.parentName} (MSME Udyam Reg: {CONFIG.udyamNo}).
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>2. Scope of Educational Offerings</h3>
                  <p>
                    {CONFIG.brandName} delivers digital learning materials, structured
                    guides, and workflow training covering ChatGPT, Canva, Gemini, and
                    Claude across tiered plans (₹0 Demo, ₹99, ₹199, and ₹299). Curricula
                    may be updated periodically to reflect evolving software interfaces.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>3. Pricing &amp; Authorized Payments</h3>
                  <p>
                    All published prices are one-time educational fees with no hidden
                    monthly auto-renewal. Payments are recognized solely when completed
                    through official {CONFIG.parentName} invoices or approved payment
                    gateways linked via <strong>rammsgroups.in</strong>. Cash or unverified
                    personal transfers are not authorized.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>4. Eligibility &amp; Guardian Supervision</h3>
                  <p>
                    Learners must furnish accurate registration details during enrollment.
                    Individuals under 18 years of age should enroll and execute transactions
                    only with the explicit consent and supervision of a parent or legal guardian.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>5. Intellectual Property &amp; Permitted Use</h3>
                  <p>
                    All {CONFIG.brandName} training modules, documents, layouts, and
                    reference templates are licensed strictly for individual non-commercial
                    learning. Unauthorized resale, copying, public distribution, or piracy
                    without prior written authorization is strictly prohibited.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>6. Account Conduct &amp; Suspension</h3>
                  <p>
                    Access may be suspended or revoked in instances of fraudulent payment
                    activity, abusive chargebacks, credential sharing, misconduct toward
                    support personnel, or unauthorized redistribution of proprietary material.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>7. Limitation of Liability</h3>
                  <p>
                    Instructional content is supplied on an “as-is” educational basis.{' '}
                    {CONFIG.brandName} and {CONFIG.parentName} are not liable for feature
                    changes, pricing updates, or outages imposed by third-party software
                    providers, nor for outcomes based on independent user decisions.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>8. Amendments &amp; Dispute Resolution</h3>
                  <p>
                    These terms may be revised periodically as offerings evolve and are
                    governed by applicable laws of India. Any concern should first be
                    directed to <strong>{CONFIG.email}</strong> for fair, good-faith resolution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: Refund & Cancellation Policy */}
        <section className="policy-section section-alt" id="refund">
          <div className="container">
            <div className="policy-wrapper reveal">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 02 • Billing</span>
                  <h2>Refund &amp; Cancellation Policy</h2>
                </div>
                <span className="policy-meta">5-Day (120-Hour) Window</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause eligible">
                  <h3>✓ Eligible Cases (Within 5 Days)</h3>
                  <ul>
                    <li>• Requests received within 5 days (120 hours) of verified payment.</li>
                    <li>• Duplicate or accidental multiple payments for the same program.</li>
                    <li>• Verified non-delivery of access despite support outreach.</li>
                    <li>• Dissatisfaction reported within the 5-day window via official email with transaction proof.</li>
                  </ul>
                </div>

                <div className="policy-clause ineligible">
                  <h3>✕ Non-Eligible Cases</h3>
                  <ul>
                    <li>• Requests submitted after the 5-day (120-hour) eligibility period.</li>
                    <li>• Claims concerning third-party paid subscriptions (ChatGPT Plus, Canva Pro, etc.), which are expressly excluded.</li>
                    <li>• Accounts flagged for unauthorized sharing, resale, or policy breach.</li>
                    <li>• Transfers made to unverified personal accounts or third-party sites.</li>
                  </ul>
                </div>

                <div className="policy-clause">
                  <h3>Refund Submission Procedure</h3>
                  <p>
                    Email <strong>{CONFIG.email}</strong> from your registered email
                    address with the subject line <em>“{CONFIG.brandName} Refund Request”</em>{' '}
                    and attach:
                  </p>
                  <ul>
                    <li>1. Full name and enrolled plan (₹99 / ₹199 / ₹299)</li>
                    <li>2. Official payment gateway transaction ID or receipt screenshot</li>
                    <li>3. Registered phone number and concise reason for the request</li>
                  </ul>
                </div>

                <div className="policy-clause">
                  <h3>Settlement Timeline &amp; Cancellation</h3>
                  <p>
                    Following verification, approved refunds are typically initiated within
                    2 business days and generally reflect in the original payment source
                    within 5–7 business days, subject to banking and gateway settlement cycles.
                    As all plans are one-time purchases, no recurring subscription cancellation is required.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: Privacy Policy */}
        <section className="policy-section section-alt" id="privacy">
          <div className="container">
            <div className="policy-wrapper reveal">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 03 • Data Protection</span>
                  <h2>Privacy Policy</h2>
                </div>
                <span className="policy-meta">Effective: {CONFIG.lastUpdated}</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause">
                  <h3>1. Information Collected</h3>
                  <p>
                    During inquiries or enrollment, we may collect your name, email address,
                    phone/WhatsApp number, city, selected plan, and payment transaction
                    references solely for service fulfillment and statutory record-keeping.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>2. Payment Processing Security</h3>
                  <p>
                    Digital transactions are processed through authorized payment gateways
                    (such as Razorpay). {CONFIG.brandName} does not collect, view, or store
                    debit/credit card CVV codes, banking passwords, or UPI PINs.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>3. Purpose of Data Usage</h3>
                  <ul>
                    <li>• Delivering course access details and curriculum updates</li>
                    <li>• Issuing official receipts and processing eligible refunds</li>
                    <li>• Responding to customer support requests</li>
                    <li>• Preventing fraud, duplicate orders, and unauthorized access</li>
                  </ul>
                </div>

                <div className="policy-clause">
                  <h3>4. Hosting &amp; Third-Party Services</h3>
                  <p>
                    This portal does not embed intrusive advertising trackers. Hosting
                    infrastructure (such as Vercel), typography delivery (Google Fonts),
                    and external communication/payment providers may process standard technical
                    logs under their respective privacy policies.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>5. Confidentiality &amp; Limited Disclosure</h3>
                  <p>
                    Personal contact information is neither sold nor leased to third-party
                    marketers. Data is disclosed only where required for payment settlement,
                    service delivery, or lawful regulatory compliance.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>6. User Rights &amp; Privacy Contact</h3>
                  <p>
                    In alignment with applicable Indian data protection principles, users
                    may request correction or deletion of optional contact records (excluding
                    mandated tax and billing logs) by writing to <strong>{CONFIG.email}</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Disclaimer & Verification Notice */}
        <section className="policy-section section-alt" id="disclaimer" style={{ paddingBottom: '68px' }}>
          <div className="container">
            <div className="policy-wrapper reveal">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 04 • Notices</span>
                  <h2>Disclaimer &amp; Official Verification Notice</h2>
                </div>
                <span className="policy-meta">Public Disclosure</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause">
                  <h3>Independent Educational Entity</h3>
                  <p>
                    {CONFIG.brandName} is an independent training brand and is not affiliated
                    with, sponsored by, endorsed, or authorized by OpenAI (ChatGPT), Canva,
                    Google (Gemini), or Anthropic (Claude). All trademarks remain the property
                    of their respective owners.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>No Earnings or Placement Guarantee</h3>
                  <p>
                    Skill acquisition enhances digital efficiency; however, individual outcomes
                    depend on personal effort, execution quality, and market demand.{' '}
                    {CONFIG.brandName} makes no guarantee of financial earnings, freelance
                    contracts, or employment placement.
                  </p>
                </div>

                <div className="policy-clause highlight-full">
                  <h3>Cyber &amp; Fire Insurance Awareness Material</h3>
                  <p>
                    Any complimentary educational videos or publications addressing cyber
                    insurance or fire insurance under {CONFIG.brandName} are provided
                    exclusively for general awareness. They do not constitute licensed
                    insurance solicitation, underwriting, or personalized financial advice.
                    Verify coverage terms with an authorized insurer prior to purchasing any policy.
                  </p>
                </div>
              </div>

              <div className="policy-warning-box">
                <strong>Important Fee Verification Notice:</strong> Neither{' '}
                {CONFIG.brandName} nor {CONFIG.parentName} charges any job application,
                registration, or onboarding fee. Do not pay fees (including recurring monthly
                charges) prompted on third-party job aggregators or unauthorized websites.
                Always verify directly via <strong>https://rammsgroups.in</strong>,{' '}
                <strong>{CONFIG.email}</strong>, or <strong>{CONFIG.whatsappDisplay}</strong>.
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Light Footer */}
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
                {CONFIG.brandName} Digital Learning Division. {CONFIG.parentLabel}:{' '}
                <strong>{CONFIG.parentName}</strong> ({CONFIG.udyamNo}).
              </p>
            </div>

            <div>
              <h4>Navigation</h4>
              <ul className="footer-links">
                <li><a href="#tools">AI Platforms</a></li>
                <li><a href="#courses">Programs (₹0 – ₹299)</a></li>
                <li><a href="#roadmap">Onboarding Process</a></li>
                <li><a href="#about">About {CONFIG.brandName}</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4>Policies</h4>
              <ul className="footer-links">
                <li><a href="#terms">Terms &amp; Conditions</a></li>
                <li><a href="#refund">Refund Policy (5 Days)</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#disclaimer">Disclaimer &amp; Notice</a></li>
              </ul>
            </div>

            <div>
              <h4>Official Support</h4>
              <ul className="footer-links">
                <li><a href="#contact">Contact Form</a></li>
                <li><a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></li>
                <li>
                  <a
                    href={`https://wa.me/${CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {CONFIG.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={CONFIG.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {CONFIG.parentLabel}: rammsgroups.in ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              <strong>Legal Notice:</strong> Operational policies published above are
              standard launch disclosures and may be reviewed by qualified legal counsel
              for future commercial scaling. Independent brand — not affiliated with OpenAI,
              Canva, Google, or Anthropic.
            </p>
            <p>
              © {new Date().getFullYear()} {CONFIG.brandName} • {CONFIG.parentLabel}:{' '}
              {CONFIG.parentName} ({CONFIG.udyamNo}). All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Contact Button */}
      <a href="#contact" className="floating-contact" aria-label="Contact Us">
        <ChatSvg />
        <span>Contact Us</span>
      </a>

      {/* Enrollment Modal */}
      {selectedCourse && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Enroll in ${selectedCourse.title}`}
          onClick={() => setSelectedCourse(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedCourse(null)}
            >
              ×
            </button>
            <h3>{selectedCourse.title}</h3>
            <p className="modal-price">
              {selectedCourse.price} •{' '}
              {selectedCourse.id === 'demo0' ? 'Complimentary Access' : 'One-Time Fee'}
            </p>
            <div className="modal-tools">
              {selectedCourse.tools.map((tool) => (
                <span key={tool} className="tool-pill">
                  {tool}
                </span>
              ))}
            </div>
            <p style={{ fontSize: '0.9rem', color: '#526277' }}>
              Proceed via any verified {CONFIG.brandName} channel below to receive
              official checkout instructions and access details:
            </p>
            <div className="modal-actions">
              <a
                href={buildCourseWhatsAppUrl(selectedCourse)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sky btn-full"
              >
                Continue on WhatsApp ↗
              </a>
              <a
                href={buildCourseMailUrl(selectedCourse)}
                className="btn btn-primary btn-full"
              >
                Request via Email ({CONFIG.email})
              </a>
              <a
                href="#contact"
                className="btn btn-outline btn-full"
                onClick={() => setSelectedCourse(null)}
              >
                Open Inquiry Form
              </a>
            </div>
            <p className="modal-fineprint">
              Verification Note: Remit payments strictly via official {CONFIG.parentName}{' '}
              invoices or approved links. 5-day (120-hour) refund eligibility applies.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
