import React, { useEffect, useState } from 'react';

const CONFIG = {
  brandName: 'DB 360',
  tagline: 'AI & Smart Work Skills',
  leadName: 'Vishu Bharadwaj',
  parentName: 'RAMMS GROUPS',
  parentFullName: 'Reliable Asset Management Multiple Services Groups',
  parentUrl: 'https://rammsgroups.in',
  udyamNo: 'UDYAM-UP-70-0040454',
  email: 'info@rammsgroups.in',
  whatsappDisplay: '+91 7991245586',
  whatsappNumber: '917991245586',
  lastUpdated: '24 December 2026',
  // Jab ChatGPT se banaya PNG logo public/db360-logo.png par upload karo, to neeche '/db360-logo.png' likh dena:
  customLogoUrl: '',
  // Razorpay payment links ready hone par yahan paste karo:
  razorpayLinks: {
    demo0: '',
    starter99: '',
    creator199: '',
    complete299: '',
  },
};

const STATS = [
  { value: '4 Tools', label: 'ChatGPT, Canva, Gemini & Claude' },
  { value: '₹0 – ₹299', label: 'Clear One-Time Course Packs' },
  { value: '5 Days', label: '120-Hour Refund Window' },
  { value: 'Official', label: 'Billing via RAMMS GROUPS' },
];

const TOOLS_INFO = [
  {
    code: 'GPT',
    name: 'ChatGPT',
    tier: '₹99+ Packs',
    desc: 'Effective Hindi & English prompts, study notes, summaries, emails, bios aur daily productivity workflows.',
  },
  {
    code: 'CNV',
    name: 'Canva',
    tier: '₹199+ Packs',
    desc: 'Clean posters, social posts, thumbnails, presentations aur quick reel graphics banana — beginners ke liye easy.',
  },
  {
    code: 'GMN',
    name: 'Gemini',
    tier: '₹199+ Packs',
    desc: 'Fast research, structured ideas, document summarization aur Google ecosystem ke saath smart kaam.',
  },
  {
    code: 'CLD',
    name: 'Claude',
    tier: '₹299 Pack',
    desc: 'Long-form structured documents, proposals, planning sheets, aur clean coding / website drafts banana.',
  },
];

const DEMO_PACK = {
  id: 'demo0',
  tier: 'Free Demo',
  title: '₹0 AI Starter Demo & Overview',
  price: '₹0',
  tools: ['ChatGPT Basics', 'AI Roadmap', 'Free Preview'],
  summary:
    'Pehle ₹0 Free Demo se shuru karein — samjhein ki AI tools rozana ke kaam, padhai aur digital creation mein kaise help karte hain.',
};

const COURSES = [
  {
    id: 'starter99',
    tier: 'Starter Pack',
    title: 'ChatGPT Mastery Basics',
    price: '₹99',
    tools: ['ChatGPT'],
    bestFor: 'Students & beginners starting with AI',
    popular: false,
    features: [
      'Smart Hindi & English prompt frameworks',
      'Notes, summaries, study & assignment workflows',
      'Emails, bios, WhatsApp replies & captions',
      'Easy mobile & laptop friendly practical examples',
    ],
  },
  {
    id: 'creator199',
    tier: 'Creator Pack',
    title: 'ChatGPT + Canva + Gemini',
    price: '₹199',
    tools: ['ChatGPT', 'Canva', 'Gemini'],
    bestFor: 'Creators, freelancers & small business owners',
    popular: true,
    features: [
      'Everything included in the ₹99 ChatGPT Starter Pack',
      'Canva designs: posters, reels, thumbnails & PPTs',
      'Gemini for fast research, doc summaries & ideas',
      'Combined workflow to plan & design content faster',
    ],
  },
  {
    id: 'complete299',
    tier: 'Complete AI Pack',
    title: 'ChatGPT + Canva + Gemini + Claude',
    price: '₹299',
    tools: ['ChatGPT', 'Canva', 'Gemini', 'Claude'],
    bestFor: 'Serious learners & digital service starters',
    popular: false,
    features: [
      'Everything included in the ₹199 Creator Pack',
      'Claude for structured long-form docs & proposals',
      'Using Claude for clean coding & website drafts',
      'Complete 4-tool smart work productivity system',
    ],
  },
];

const COMPARE_ROWS = [
  { feature: 'ChatGPT Prompting & Workflows', demo: 'Overview', p99: '✓', p199: '✓', p299: '✓' },
  { feature: 'Canva Design Workflows', demo: '—', p99: '—', p199: '✓', p299: '✓' },
  { feature: 'Gemini Research & Doc Drafting', demo: '—', p99: '—', p199: '✓', p299: '✓' },
  { feature: 'Claude Long-Form & Coding Drafts', demo: '—', p99: '—', p199: '—', p299: '✓' },
  { feature: 'Mobile & Laptop Friendly', demo: '✓', p99: '✓', p199: '✓', p299: '✓' },
  { feature: 'Official Invoice & Support', demo: '—', p99: '✓', p199: '✓', p299: '✓' },
  { feature: '5-Day (120-Hr) Refund Window', demo: 'Free', p99: '✓', p199: '✓', p299: '✓' },
  { feature: 'Paid Tool Subscriptions Included', demo: 'No', p99: 'No', p199: 'No', p299: 'No' },
];

const STEPS = [
  {
    num: '01',
    title: 'Choose Your Pack',
    desc: 'Free ₹0 Demo se start karein ya seedha ₹99, ₹199, ya ₹299 mein se apni zaroorat ka pack select karein.',
  },
  {
    num: '02',
    title: 'Official Payment Only',
    desc: 'Sirf RAMMS GROUPS ke official Razorpay / checkout link par payment karein — personal UPI ya cash bilkul nahi.',
  },
  {
    num: '03',
    title: 'Receive Course Access',
    desc: 'Payment verification ke baad aapke registered email ya WhatsApp par course access details share ki jaati hain.',
  },
  {
    num: '04',
    title: 'Learn & Practice Daily',
    desc: 'Mobile ya laptop se apni speed par seekhein aur rozana ke kaam, design aur study mein AI use karein.',
  },
];

const FAQS = [
  {
    q: 'Kya paid AI subscriptions (ChatGPT Plus / Canva Pro / Claude Pro) course mein included hain?',
    a: 'Nahi. Yeh practical learning aur skill-building course hai. Isme kisi bhi third-party AI tool ka paid subscription included nahi hai — aap free plans se hi saari workflows practice kar sakte hain.',
  },
  {
    q: 'Kya main sirf mobile phone se seekh sakta/sakti hoon?',
    a: 'Haan, saare learning workflows mobile phone aur laptop dono par asaani se seekhe aur practice kiye ja sakte hain.',
  },
  {
    q: 'Kya yeh one-time payment hai ya koi monthly auto-debit hoga?',
    a: 'Yeh strict one-time course fee (₹99 / ₹199 / ₹299) hai. Koi hidden recurring subscription ya monthly auto-renewal charge nahi hota.',
  },
  {
    q: 'Refund policy kya hai aur kitne din mein paisa wapas milta hai?',
    a: 'Digital course purchase ke 5 din (120 hours) ke andar official email info@rammsgroups.in par valid request bhej sakte hain. Verification ke baad refund aam taur par ~5–7 business days mein original payment source par process hota hai.',
  },
  {
    q: 'DB 360 aur RAMMS GROUPS ka kya relation hai?',
    a: 'DB 360 ek digital learning initiative hai jo Vishu Bharadwaj ke leadership mein RAMMS GROUPS (Udyam Reg: UDYAM-UP-70-0040454) ke official billing aur compliance banner ke andar chalta hai.',
  },
  {
    q: 'Kya DB 360 koi joining fee ya job guarantee charge karta hai?',
    a: 'Bilkul nahi. Koi job application ya partner joining fee nahi hoti, aur koi guaranteed income ya job placement claim nahi kiya jata. Sirf official channels (rammsgroups.in & info@rammsgroups.in) par hi bharosa karein.',
  },
];

function DbLogoMark({ size = 40 }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (CONFIG.customLogoUrl && !imgFailed) {
    return (
      <img
        src={CONFIG.customLogoUrl}
        alt="DB 360 Logo"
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
    topic: 'Course Inquiry (₹99 / ₹199 / ₹299)',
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

    // Safety fallback so nothing stays hidden on older mobile browsers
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
    const text = `Hi RAMMS GROUPS / DB 360 Team, I want details for ${course.title} (${course.price}). Please share official enrollment instructions.`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildCourseMailUrl = (course) => {
    const subject = `DB 360 Enrollment - ${course.title} (${course.price})`;
    const body = `Hello RAMMS GROUPS Team,\n\nI want to join ${course.title} (${course.price}) under DB 360.\nPlease share official details and next steps.\n\nName:\nCity:\nPhone:`;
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
      setFormError('Please enter your name and message before sending.');
      return;
    }
    const text = [
      `Hello DB 360 / RAMMS GROUPS Team,`,
      `Name: ${formData.name.trim()}`,
      formData.contact.trim() ? `Phone/City: ${formData.contact.trim()}` : null,
      `Topic: ${formData.topic}`,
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
      setFormError('Please enter your name and message before sending.');
      return;
    }
    const subject = `DB 360 Contact - ${formData.topic}`;
    const body = [
      `Name: ${formData.name.trim()}`,
      `Phone/City: ${formData.contact.trim() || 'Not provided'}`,
      `Topic: ${formData.topic}`,
      '',
      formData.message.trim(),
    ].join('\n');
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className={`app-shell ${jsReady ? 'js-ready' : ''}`}>
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <div className="bg-scene" aria-hidden="true" />

      {/* Sticky White Frosted Glass Navbar */}
      <div className="navbar-wrap">
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
          <a href="#top" className="brand" aria-label="DB 360 Home">
            <DbLogoMark size={40} />
            <span className="brand-text">
              <span className="brand-title">{CONFIG.brandName}</span>
              <span className="brand-sub">{CONFIG.tagline}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            <a href="#courses">Courses</a>
            <a href="#roadmap">Roadmap</a>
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
              {CONFIG.parentName} ↗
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
            <a href="#courses" onClick={() => setMenuOpen(false)}>Courses (₹0 – ₹299)</a>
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
              href={CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-full"
            >
              Visit {CONFIG.parentName} Main Site ↗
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
                Powered by {CONFIG.parentName} • Official Digital Learning Brand
              </div>

              <h1 className="hero-title">
                Practical <span className="text-accent">AI Tools &amp; Smart Work</span> Skills For Everyday Use
              </h1>

              <p className="hero-desc">
                ChatGPT, Canva, Gemini aur Claude ko padhai, content creation,
                design aur rozana ke kaam mein smart tareeke se use karna seekhein
                — Hindi + English friendly modules, ₹0 Free Demo se lekar ₹299 tak.
              </p>

              <div className="hero-cta">
                <a href="#courses" className="btn btn-primary">
                  Explore Courses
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
                  rammsgroups.in ↗
                </a>
              </div>

              <div className="trust-row">
                <span className="trust-chip">MSME: {CONFIG.udyamNo}</span>
                <span className="trust-chip">5-Day Refund Window</span>
                <span className="trust-chip">One-Time Fee Only</span>
                <span className="trust-chip">Mobile &amp; Laptop Ready</span>
              </div>
            </div>

            <aside className="glass-stack-card" aria-label="Course Tiers Summary">
              <div className="stack-head">
                <span>
                  <span className="stack-dot" />
                  DB 360 Learning Path
                </span>
                <span>Led by {CONFIG.leadName}</span>
              </div>

              <div className="stack-rows">
                <div className="stack-row">
                  <div>
                    <strong>Demo Preview</strong>
                    <small>Basics &amp; AI Roadmap</small>
                  </div>
                  <span className="stack-price">₹0</span>
                </div>
                <div className="stack-row">
                  <div>
                    <strong>Starter Pack</strong>
                    <small>ChatGPT</small>
                  </div>
                  <span className="stack-price">₹99</span>
                </div>
                <div className="stack-row active">
                  <div>
                    <strong>Creator Pack ★</strong>
                    <small>ChatGPT + Canva + Gemini</small>
                  </div>
                  <span className="stack-price">₹199</span>
                </div>
                <div className="stack-row">
                  <div>
                    <strong>Complete AI Pack</strong>
                    <small>ChatGPT + Canva + Gemini + Claude</small>
                  </div>
                  <span className="stack-price">₹299</span>
                </div>
              </div>

              <div className="stack-foot">
                <span>Official billing via rammsgroups.in</span>
                <a href="#courses" style={{ color: '#1e40af', fontWeight: 700 }}>
                  View packs →
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Highlights Strip */}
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

        {/* Tools Covered Showcase */}
        <section className="section section-alt" id="tools">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">Curriculum Overview</span>
              <h2>4 Core Tools You Will Practice</h2>
              <p>
                Bina heavy technical jargon ke — seedha woh practical workflows jo
                students, creators aur freelancers roz use karte hain.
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

        {/* Courses & Pricing Section */}
        <section className="section" id="courses">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">Simple Pricing</span>
              <h2>Choose Your AI Course Pack</h2>
              <p>
                Har tier transparent hai — apni zaroorat ke hisaab se tools pack
                chunein ya pehle ₹0 Free Demo se shuru karein.
              </p>
            </div>

            <div className="demo-banner reveal">
              <div className="demo-copy">
                <span className="demo-tag">₹0 • Free Demo Course</span>
                <h3>Start With Our Free AI Starter Demo</h3>
                <p>{DEMO_PACK.summary}</p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleEnrollClick(DEMO_PACK)}
              >
                Get Free Demo
              </button>
            </div>

            <div className="courses-grid">
              {COURSES.map((course) => (
                <article
                  key={course.id}
                  className={`course-card reveal ${course.popular ? 'popular' : ''}`}
                >
                  {course.popular && (
                    <span className="badge-popular">Most Popular</span>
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
              <table className="compare-table" aria-label="Course Tier Comparison">
                <thead>
                  <tr>
                    <th>Included Features</th>
                    <th>₹0 Demo</th>
                    <th>₹99 Starter</th>
                    <th className="highlight-col">₹199 Creator ★</th>
                    <th>₹299 Complete</th>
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
              <strong>Important Note:</strong> Third-party paid subscriptions
              (ChatGPT Plus, Canva Pro, Gemini Advanced, Claude Pro) course fee
              mein included nahi hain. Yeh sirf practical learning guides hain —
              koi guaranteed income ya job placement claim nahi kiya jata.
            </p>
          </div>
        </section>

        {/* 4-Step Learning Roadmap */}
        <section className="section section-alt" id="roadmap">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">How It Works</span>
              <h2>Simple 4-Step Enrollment Process</h2>
              <p>
                Transparent, secure aur beginner-friendly — koi hidden fee ya
                auto-debit subscription nahi.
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

        {/* About, Parent Backing & Free Awareness */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">About DB 360</span>
              <h2>Built For Learners, Backed By RAMMS GROUPS</h2>
              <p>
                {CONFIG.brandName} ko {CONFIG.leadName} dwara lead kiya jata hai,
                jabki official billing, invoicing aur policy compliance{' '}
                <strong>{CONFIG.parentName}</strong> ke framework mein manage
                hote hain.
              </p>
            </div>

            <div className="info-grid-3">
              <div className="glass-box reveal">
                <div className="box-icon">
                  <UsersSvg />
                </div>
                <h3>Who Is DB 360 For?</h3>
                <p>
                  Koi prior coding ya heavy tech background zaroori nahi — seedha
                  rozana ke practical use-cases par focus hai.
                </p>
                <ul className="mini-list">
                  <li>• College &amp; school students (notes &amp; PPTs)</li>
                  <li>• Creators &amp; aspiring freelancers</li>
                  <li>• Small shopkeepers &amp; local businesses</li>
                  <li>• Beginners exploring modern AI workflows</li>
                </ul>
              </div>

              <div className="glass-box reveal">
                <div className="box-icon">
                  <ShieldSvg />
                </div>
                <h3>Official Parent Backing</h3>
                <p>
                  Customer safety aur clear accounting ke liye sabhi orders aur
                  support official channels par hi chalte hain.
                </p>
                <ul className="mini-list">
                  <li>• Entity: <strong>{CONFIG.parentName}</strong></li>
                  <li>• MSME Udyam: <strong>{CONFIG.udyamNo}</strong></li>
                  <li>• Official Email: <strong>{CONFIG.email}</strong></li>
                  <li>• Billing: Only via <strong>rammsgroups.in</strong></li>
                </ul>
              </div>

              <div className="glass-box reveal">
                <div className="box-icon">
                  <PlaySvg />
                </div>
                <h3>Free Awareness Content</h3>
                <p>
                  Paid courses ke alawa, beginners ke liye useful educational
                  videos aur general insurance awareness bhi free share hoti hai.
                </p>
                <ul className="mini-list">
                  <li>• Beginner AI tips &amp; mini demos</li>
                  <li>• Cyber insurance general awareness basics</li>
                  <li>• Fire insurance general awareness basics</li>
                  <li>• Educational purpose only (not licensed advice)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section className="section section-alt" id="contact">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-label">Get In Touch</span>
              <h2>Contact Us</h2>
              <p>
                Course detail, ₹0 Free Demo, invoice copy, ya refund request ke
                liye seedha hamare official channels se baat karein.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-panel reveal">
                <h3>Official Verified Channels</h3>
                <p>
                  Personal UPI ya unknown third-party links par payment na
                  karein — sirf neeche diye verified channels par connect karein.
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
                    <small>Official WhatsApp</small>
                    <strong>{CONFIG.whatsappDisplay}</strong>
                  </div>
                  <a
                    href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent('Hi DB 360 / RAMMS GROUPS Team, I have a query about your AI courses.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-btn"
                  >
                    Chat ↗
                  </a>
                </div>

                <div className="contact-item">
                  <div>
                    <small>Parent Company</small>
                    <strong>{CONFIG.parentName} (rammsgroups.in)</strong>
                  </div>
                  <a
                    href={CONFIG.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-btn"
                  >
                    Open ↗
                  </a>
                </div>

                <div className="contact-item">
                  <div>
                    <small>Brand Lead &amp; MSME Ref</small>
                    <strong>{CONFIG.leadName} • {CONFIG.udyamNo}</strong>
                  </div>
                </div>
              </div>

              <form
                className="contact-form-card reveal"
                onSubmit={(e) => e.preventDefault()}
              >
                <h3>Send Us a Message</h3>
                <p>
                  Details bharne ke baad apni pasand se WhatsApp ya Email button
                  dabayein (koi automatic message send nahi hota).
                </p>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="db-name">Your Name *</label>
                    <input
                      id="db-name"
                      name="name"
                      type="text"
                      placeholder="e.g. Rahul Kumar"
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
                      placeholder="e.g. 98XXXXXX12 / Patna"
                      value={formData.contact}
                      onChange={handleFormChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="db-topic">Select Topic</label>
                  <select
                    id="db-topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleFormChange}
                  >
                    <option>₹0 Free Demo Course</option>
                    <option>Course Inquiry (₹99 / ₹199 / ₹299)</option>
                    <option>Invoice / Payment Verification</option>
                    <option>Refund Request (Within 5 Days)</option>
                    <option>Privacy / Data Inquiry</option>
                    <option>General Collaboration</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="db-message">Your Message *</label>
                  <textarea
                    id="db-message"
                    name="message"
                    placeholder="Apna sawal ya jis course/policy ke baare mein jaanna hai woh likhein..."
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
                    Send on WhatsApp ↗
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

        {/* FAQ Section */}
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

        {/* Legal & Policies Header + Quick Jump Bar */}
        <section className="policy-nav-bar section-alt" id="policies">
          <div className="container">
            <div className="section-head reveal" style={{ marginBottom: '22px' }}>
              <span className="section-label">Transparency &amp; Legal</span>
              <h2>Official Policies &amp; Disclosures</h2>
              <p>
                Har policy alag-alag section mein clearly likhi gayi hai taaki
                enrollment se pehle aur baad mein koi confusion na rahe.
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

        {/* SEPARATE SECTION 1: Terms & Conditions */}
        <section className="policy-section section-alt" id="terms">
          <div className="container">
            <div className="policy-wrapper reveal">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 01 • Legal</span>
                  <h2>Terms &amp; Conditions</h2>
                </div>
                <span className="policy-meta">Last Updated: {CONFIG.lastUpdated}</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause">
                  <h3>1. Acceptance &amp; Brand Relationship</h3>
                  <p>
                    By accessing this website or enrolling in any DB 360 course,
                    you agree to these Terms &amp; Conditions. DB 360 is a digital
                    learning brand operated under {CONFIG.parentName} (
                    {CONFIG.parentFullName}, Udyam Reg: {CONFIG.udyamNo}).
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>2. Scope of Services</h3>
                  <p>
                    DB 360 provides beginner-friendly educational content,
                    recorded/digital learning guides, and practical workflows for
                    tools such as ChatGPT, Canva, Gemini, and Claude across tiered
                    packs (₹0 Demo, ₹99, ₹199, ₹299). Course content may be
                    periodically updated for clarity.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>3. Pricing &amp; Official Payments Only</h3>
                  <p>
                    All listed prices are one-time educational fees with no
                    hidden monthly auto-renewal. Payments are valid only when made
                    through official {CONFIG.parentName} invoicing or approved
                    payment links (e.g., Razorpay on <strong>rammsgroups.in</strong>).
                    Cash payments and transfers to personal UPI IDs are not
                    authorized.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>4. Eligibility &amp; Guardian Consent</h3>
                  <p>
                    Users must provide accurate contact details (name, email,
                    phone) during enrollment. Learners under 18 years of age
                    should enroll and complete payments only with parent or legal
                    guardian knowledge and consent.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>5. Intellectual Property &amp; No Resale</h3>
                  <p>
                    All DB 360 course modules, PDFs, notes, layouts, and custom
                    templates are intended strictly for single-buyer personal
                    learning. Reselling, redistributing, pirating, screen-recording
                    for resale, or uploading paid modules publicly without written
                    permission from {CONFIG.parentName} is prohibited.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>6. User Conduct &amp; Access Suspension</h3>
                  <p>
                    We reserve the right to suspend course access if fraudulent
                    payment activity, chargeback abuse, credential sharing,
                    harassment toward staff, or unlawful redistribution of course
                    material is detected.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>7. Limitation of Liability</h3>
                  <p>
                    DB 360 and {CONFIG.parentName} provide educational material
                    on an “as-is” basis. We are not liable for changes made by
                    third-party platforms (such as OpenAI, Canva, Google, or
                    Anthropic), internet outages, or decisions taken solely based
                    on general educational videos.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>8. Updates, Governing Law &amp; Disputes</h3>
                  <p>
                    These terms may be updated as offerings evolve and are
                    governed by applicable Indian laws. For any dispute or query,
                    please contact <strong>{CONFIG.email}</strong> first so we
                    can aim to resolve the matter fairly through mutual discussion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEPARATE SECTION 2: Refund & Cancellation Policy */}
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
                  <h3>✓ Eligible Refund Cases (Within 5 Days)</h3>
                  <ul>
                    <li>• Request submitted within 5 days (120 hours) of successful payment.</li>
                    <li>• Duplicate or accidental double payment for the same course pack.</li>
                    <li>• Verified non-delivery of course access after contacting support.</li>
                    <li>• Genuine dissatisfaction raised within the 5-day window via official email with order proof.</li>
                  </ul>
                </div>

                <div className="policy-clause ineligible">
                  <h3>✕ Non-Eligible Cases</h3>
                  <ul>
                    <li>• Refund requests submitted after 5 days (120 hours) from purchase.</li>
                    <li>• Expectations regarding paid third-party subscriptions (ChatGPT Plus, Canva Pro, etc.), which are clearly excluded.</li>
                    <li>• Accounts involved in unauthorized sharing, resale, or policy violations.</li>
                    <li>• Payments sent to unverified personal UPI IDs or unauthorized third-party sites.</li>
                  </ul>
                </div>

                <div className="policy-clause">
                  <h3>How to Request a Refund</h3>
                  <p>
                    Send an email from your registered address to{' '}
                    <strong>{CONFIG.email}</strong> with the subject line{' '}
                    <em>“DB 360 Refund Request”</em> and include:
                  </p>
                  <ul>
                    <li>1. Full name &amp; course pack purchased (₹99 / ₹199 / ₹299)</li>
                    <li>2. Official Razorpay Payment ID or invoice screenshot</li>
                    <li>3. Registered phone number / email &amp; brief reason</li>
                  </ul>
                </div>

                <div className="policy-clause">
                  <h3>Processing Timeline &amp; Cancellation</h3>
                  <p>
                    After verification, approved refunds are typically initiated
                    within 2 business days and generally reflect in the original
                    payment method within ~5–7 business days (exact timing depends
                    on your bank or payment gateway). Because courses are one-time
                    purchases, there are no recurring subscriptions to cancel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEPARATE SECTION 3: Privacy Policy */}
        <section className="policy-section section-alt" id="privacy">
          <div className="container">
            <div className="policy-wrapper reveal">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 03 • Data Protection</span>
                  <h2>Privacy Policy</h2>
                </div>
                <span className="policy-meta">Last Updated: {CONFIG.lastUpdated}</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause">
                  <h3>1. Information We Collect</h3>
                  <p>
                    When you contact us or enroll, we may collect your name,
                    email address, phone/WhatsApp number, city, selected course
                    pack, and payment reference IDs (such as Razorpay transaction
                    IDs) solely to deliver services and maintain billing records.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>2. Payment Security</h3>
                  <p>
                    Online payments are processed securely through approved
                    payment gateways (such as Razorpay). DB 360 and{' '}
                    {CONFIG.parentName} do not collect or store your debit/credit
                    card CVV, net-banking passwords, or UPI PINs.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>3. How We Use Your Data</h3>
                  <ul>
                    <li>• Delivering course access links and updates</li>
                    <li>• Issuing official receipts/invoices and processing refunds</li>
                    <li>• Responding to customer support queries on email/WhatsApp</li>
                    <li>• Preventing fraud, duplicate orders, and misuse</li>
                  </ul>
                </div>

                <div className="policy-clause">
                  <h3>4. Cookies, Hosting &amp; Third-Party Tools</h3>
                  <p>
                    This landing page does not run intrusive ad-tracking scripts.
                    Standard hosting providers (such as Vercel), fonts (Google
                    Fonts), and linked services (WhatsApp, email clients, payment
                    gateways) may log basic technical data under their own privacy
                    policies.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>5. Data Sharing &amp; Protection</h3>
                  <p>
                    We do not sell or rent your personal contact information to
                    advertisers or data brokers. Data is shared only when strictly
                    necessary with payment processors, delivery/communication
                    tools, or authorities where required by law.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>6. Your Rights &amp; Grievance Contact</h3>
                  <p>
                    Aligned with India&apos;s data protection principles, you may
                    request correction or deletion of your non-mandatory contact
                    data (excluding legally required tax/billing records) by
                    emailing <strong>{CONFIG.email}</strong>. Parents or
                    guardians may also contact us regarding minor data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEPARATE SECTION 4: Independent Brand & Awareness Disclaimer */}
        <section className="policy-section section-alt" id="disclaimer" style={{ paddingBottom: '68px' }}>
          <div className="container">
            <div className="policy-wrapper reveal">
              <div className="policy-header">
                <div>
                  <span className="section-label">Section 04 • Important Notices</span>
                  <h2>Disclaimer &amp; Fraud Alert</h2>
                </div>
                <span className="policy-meta">Official Notice</span>
              </div>

              <div className="policy-grid">
                <div className="policy-clause">
                  <h3>Independent AI Tool Training</h3>
                  <p>
                    DB 360 is an independent educational sub-brand under{' '}
                    {CONFIG.parentName}. It is not affiliated with, sponsored by,
                    authorized, or endorsed by OpenAI (ChatGPT), Canva, Google
                    (Gemini), or Anthropic (Claude). All product names and
                    trademarks belong to their respective owners.
                  </p>
                </div>

                <div className="policy-clause">
                  <h3>No Guaranteed Earnings or Job Placement</h3>
                  <p>
                    Learning AI tools helps improve productivity and creative
                    workflows, but results depend strictly on individual effort,
                    skill, and market demand. DB 360 makes no promise or guarantee
                    of income, freelance clients, or job placement.
                  </p>
                </div>

                <div className="policy-clause highlight-full">
                  <h3>Cyber &amp; Fire Insurance Awareness Content</h3>
                  <p>
                    Any free YouTube videos or guides discussing cyber insurance
                    or fire insurance under DB 360 are strictly for general public
                    awareness and educational understanding. They do not
                    constitute licensed insurance solicitation, personalized
                    financial advice, or policy recommendations. Always verify
                    coverage terms with a licensed insurer or advisor before
                    buying any policy.
                  </p>
                </div>
              </div>

              <div className="policy-warning-box">
                <strong>Third-Party Payment &amp; Application Fee Alert:</strong>{' '}
