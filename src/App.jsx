import { useState, useEffect, useRef } from 'react';

const PROJECTS = [
  {
    id: 'task-tracker',
    year: '2026',
    title: 'Vazifalar boshqaruvi (Task Tracker)',
    category: 'React',
    summary:
      'Kundalik vazifalarni qo‘shish, holatini yangilash, qidirish va ustuvorlik bo‘yicha saralashga mo‘ljallangan CRUD veb-ilova.',
    details:
      'Bu loyihada asosiy e’tiborni tezlik va qulaylikka qaratdim. Foydalanuvchi vazifalarni bir necha bosishda boshqarishi, statusini almashtirishi va sahifa yopilganda ham ma’lumotlarni yo‘qotmasligi uchun LocalStorage integratsiyasini yozdim.',
    highlights: [
      'To‘liq CRUD: yaratish, ko‘rish, tahrirlash va o‘chirish',
      'Status va muhimlik darajasi bo‘yicha tezkor filtrlash',
      'Real vaqtdagi qidiruv va statistika hisobi',
      'Brauzer xotirasida avtomatik saqlash'
    ],
    stack: ['React', 'Vite', 'CSS3', 'LocalStorage'],
    mockup: 'tasks',
    demoUrl: '#',
    repoUrl: 'https://github.com/gulomjon-dev'
  },
  {
    id: 'shop-ui',
    year: '2026',
    title: 'Minimal Do‘kon Interfeysi',
    category: 'UI',
    summary:
      'Mahsulotlar katalogi, kategoriya filtrlari va jonli hisoblanadigan savatchaga ega onlayn do‘kon front-end qismi.',
    details:
      'Ortiqcha bezaklarsiz, faqat mahsulot va xarid jarayoniga urg‘u berilgan interfeys. Savatcha holati kontekst orqali boshqariladi va mobil ekranlarda bir qo‘l bilan ishlatishga qulay qilingan.',
    highlights: [
      'Mahsulotlarni kategoriya va narx bo‘yicha saralash',
      'Savatchada son va umumiy summani jonli yangilash',
      'Tezkor mahsulot ko‘rish oynasi',
      'Moslashuvchan grid tizimi'
    ],
    stack: ['React', 'Context API', 'CSS Grid'],
    mockup: 'shop',
    demoUrl: '#',
    repoUrl: 'https://github.com/gulomjon-dev'
  },
  {
    id: 'weather-app',
    year: '2025',
    title: 'Ob-havo Kuzatuvchi',
    category: 'Web',
    summary:
      'Shahar nomi bo‘yicha joriy harorat, namlik va shamol tezligini REST API orqali olib ko‘rsatadigan ixcham ilova.',
    details:
      'Tashqi API bilan ishlash, yuklanish holatlari va tarmoq xatoliklarini to‘g‘ri boshqarishni amalda mustahkamlash uchun tayyorlangan loyiha.',
    highlights: [
      'Async/await orqali toza API so‘rovlari',
      'Xatolik va bo‘sh holatlar uchun tushunarli xabarlar',
      'So‘nggi qidirilgan shaharlarni eslab qolish',
      'Yengil va tezkor yuklanish'
    ],
    stack: ['JavaScript', 'REST API', 'CSS3'],
    mockup: 'weather',
    demoUrl: '#',
    repoUrl: 'https://github.com/gulomjon-dev'
  },
  {
    id: 'budget-log',
    year: '2025',
    title: 'Shaxsiy Xarajatlar Kundaligi',
    category: 'React',
    summary:
      'Kirim va chiqimlarni qayd etib borish hamda oylik qoldiqni kuzatish uchun sodda moliyaviy vosita.',
    details:
      'Har kunlik mayda xarajatlarni tez yozib borish uchun qilingan. Ma’lumotlar kategoriyalarga ajratiladi va oylik umumiy balans avtomatik hisoblanadi.',
    highlights: [
      'Kirim va chiqimlarni alohida qayd etish',
      'Kategoriyalar kesimida ulushni ko‘rish',
      'Sana bo‘yicha tartiblash',
      'Offline rejimda ishlash'
    ],
    stack: ['React', 'JavaScript', 'LocalStorage'],
    mockup: 'finance',
    demoUrl: '#',
    repoUrl: 'https://github.com/gulomjon-dev'
  }
];

const STACK_GROUPS = [
  {
    title: 'Asosiy',
    items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3 / Flexbox / Grid']
  },
  {
    title: 'Ish jarayoni',
    items: ['Vite', 'Git & GitHub', 'REST API', 'Responsive dizayn']
  },
  {
    title: 'Hozir o‘rganmoqdaman',
    items: ['TypeScript', 'Next.js asoslari', 'UI mikro-interaksiyalar', 'Testlash']
  }
];

const JOURNEY = [
  {
    period: '2026',
    role: 'React & Vite amaliy loyihalar',
    note: 'CRUD tizimlari, shaxsiy veb-ilovalar va toza komponent arxitekturasi ustida ishlash.'
  },
  {
    period: '2025',
    role: 'JavaScript chuqurlashtirilgan amaliyot',
    note: 'Asinxron so‘rovlar, REST API, DOM bilan ishlash va brauzer xotirasi.'
  },
  {
    period: '2024',
    role: 'Frontend asoslari',
    note: 'Semantik HTML, moslashuvchan CSS maketlar va Git bilan ishlashni boshlash.'
  }
];

// Scroll paytida sokin paydo bo'lish
function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.unobserve(node);
        }
      },
      { threshold: 0.1 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: delay + 'ms' }}
      className={'fade-block ' + (shown ? 'is-visible ' : '') + className}
    >
      {children}
    </div>
  );
}

// Loyiha kartochkalari uchun minimalist CSS maket (emoji o'rniga)
function ProjectMockup({ type }) {
  if (type === 'tasks') {
    return (
      <div className="mockup mockup-tasks" aria-hidden="true">
        <div className="m-bar">
          <span className="m-title-line" />
          <span className="m-pill accent" />
        </div>
        <div className="m-row done">
          <span className="m-check" />
          <span className="m-line w-65" />
          <span className="m-tag" />
        </div>
        <div className="m-row">
          <span className="m-check" />
          <span className="m-line w-80" />
          <span className="m-tag accent-soft" />
        </div>
        <div className="m-row">
          <span className="m-check" />
          <span className="m-line w-50" />
          <span className="m-tag" />
        </div>
      </div>
    );
  }

  if (type === 'shop') {
    return (
      <div className="mockup mockup-shop" aria-hidden="true">
        <div className="m-bar">
          <span className="m-line w-35" />
          <span className="m-pill" />
        </div>
        <div className="m-shop-grid">
          <div className="m-shop-card">
            <div className="m-thumb" />
            <span className="m-line w-80" />
            <span className="m-line w-40 muted" />
          </div>
          <div className="m-shop-card">
            <div className="m-thumb alt" />
            <span className="m-line w-65" />
            <span className="m-line w-40 muted" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'weather') {
    return (
      <div className="mockup mockup-weather" aria-hidden="true">
        <div className="m-weather-top">
          <div>
            <span className="m-temp">22°</span>
            <span className="m-line w-50 muted" />
          </div>
          <div className="m-sun" />
        </div>
        <div className="m-weather-stats">
          <div className="m-stat-box" />
          <div className="m-stat-box" />
          <div className="m-stat-box" />
        </div>
      </div>
    );
  }

  return (
    <div className="mockup mockup-finance" aria-hidden="true">
      <div className="m-bar">
        <span className="m-line w-40" />
        <span className="m-pill accent" />
      </div>
      <div className="m-bars">
        <span style={{ height: '42%' }} />
        <span style={{ height: '72%' }} />
        <span style={{ height: '55%' }} />
        <span className="active" style={{ height: '90%' }} />
        <span style={{ height: '62%' }} />
      </div>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState('Barchasi');
  const [activeProject, setActiveProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleProjects =
    filter === 'Barchasi'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === filter);

  const handleCopy = () => {
    const email = 'gulomjon.dev@example.com';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setSentNotice('Iltimos, barcha maydonlarni to‘ldiring.');
      return;
    }
    setSentNotice('Xabaringiz qabul qilindi. Tez orada javob beraman.');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSentNotice(''), 4500);
  };

  return (
    <div className="page">
      {/* Yuqori navigatsiya */}
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="#top" className="logo">
            G'ulomjon<span className="logo-dot">.</span>
          </a>

          <nav className="nav" aria-label="Asosiy menyu">
            <a href="#work">Ishlar</a>
            <a href="#about">Haqimda</a>
            <a href="#journey">Tajriba</a>
            <a href="#contact">Aloqa</a>
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="theme-btn"
              onClick={() => setDark((prev) => !prev)}
              aria-label="Mavzuni o‘zgartirish"
              title={dark ? 'Kunduzgi rejim' : 'Tungi rejim'}
            >
              {dark ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menyuni ochish"
            >
              {menuOpen ? 'Yopish' : 'Menyu'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="wrap mobile-nav">
            <a href="#work" onClick={() => setMenuOpen(false)}>Ishlar</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>Haqimda</a>
            <a href="#journey" onClick={() => setMenuOpen(false)}>Tajriba</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Aloqa</a>
          </div>
        )}
      </header>

      <main id="top" className="wrap">
        {/* Hero */}
        <section className="hero">
          <div className="availability">
            <span className="status-dot" />
            <span>Toshkent · Yangi loyihalar uchun ochiq</span>
          </div>

          <h1 className="hero-heading">
            Bozorboyev G'ulomjon — <em>sodda, tezkor va qulay</em> veb-interfeyslar yaratuvchi frontend dasturchi.
          </h1>

          <p className="hero-lead">
            Asosan React.js va Vite bilan ishlayman. Menga ortiqcha bezaklardan ko‘ra toza kod,
            tushunarli tuzilma va foydalanuvchi uchun haqiqatan ham qulay bo‘lgan ilovalar yaratish yoqadi.
          </p>

          <div className="hero-actions">
            <a href="#work" className="btn-solid">
              Loyihalarni ko‘rish
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
            <a href="#contact" className="btn-ghost">Xabar yozish</a>
          </div>

          <div className="now-strip">
            <span className="mono-label">HOZIRGI FOKUS</span>
            <p>React’da kichik biznes va kundalik boshqaruv uchun tezkor veb-ilovalar qurish.</p>
          </div>
        </section>

        {/* Tanlangan ishlar */}
        <section id="work" className="section">
          <div className="section-top">
            <div>
              <span className="mono-label">01 / LOYIHALAR</span>
              <h2>Tanlangan ishlar</h2>
            </div>

            <div className="filter-group" role="tablist" aria-label="Loyihalarni filtrlash">
              {['Barchasi', 'React', 'Web', 'UI'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  className={'filter-btn ' + (filter === tab ? 'is-active' : '')}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project, idx) => (
              <FadeIn key={project.id} delay={idx * 70}>
                <article
                  className="project-card"
                  onClick={() => setActiveProject(project)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                >
                  <div className="project-preview">
                    <ProjectMockup type={project.mockup} />
                  </div>

                  <div className="project-info">
                    <div className="project-meta">
                      <span className="mono-label">{project.year}</span>
                      <span className="project-cat">{project.category}</span>
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>

                    <div className="project-footer">
                      <div className="stack-list">
                        {project.stack.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                      <span className="open-link">Ko‘rish →</span>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Men haqimda va texnologiyalar */}
        <section id="about" className="section">
          <FadeIn>
            <div className="about-layout">
              <div className="about-intro">
                <span className="mono-label">02 / HAQIMDA</span>
                <h2>Ishga yondashuvim</h2>
              </div>

              <div className="about-body">
                <p className="large-copy">
                  Men veb-dasturlashni mayda maketlardan boshlab, asta-sekin to‘liq ishlaydigan
                  React ilovalarigacha o‘rgandim. Har bir sahifada tipografiya, bo‘shliqlar va
                  foydalanuvchi qulayligi birinchi o‘rinda turishiga e’tibor beraman.
                </p>
                <p className="muted-copy">
                  Kodni keyinchalik o‘qish va kengaytirish oson bo‘lishi uchun ortiqcha kutubxonalarsiz,
                  tushunarli komponentlarga bo‘lib yozishni afzal ko‘raman. Mobil qurilmalarda ham
                  xuddi kompyuterdagidek silliq ishlashi men uchun muhim.
                </p>

                <div className="stack-columns">
                  {STACK_GROUPS.map((group) => (
                    <div key={group.title} className="stack-col">
                      <h3>{group.title}</h3>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Tajriba / Yo'l */}
        <section id="journey" className="section">
          <FadeIn>
            <div className="section-top">
              <div>
                <span className="mono-label">03 / TAJRIBA</span>
                <h2>O‘sish yo‘lim</h2>
              </div>
            </div>

            <div className="journey-list">
              {JOURNEY.map((row, idx) => (
                <div key={idx} className="journey-row">
                  <span className="mono-label journey-year">{row.period}</span>
                  <div className="journey-content">
                    <h3>{row.role}</h3>
                    <p>{row.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Bog'lanish */}
        <section id="contact" className="section contact-section">
          <FadeIn>
            <div className="contact-layout">
              <div className="contact-left">
                <span className="mono-label">04 / ALOQA</span>
                <h2>Birga ishlashni xohlaysizmi?</h2>
                <p className="muted-copy">
                  Yangi loyiha, amaliyot yoki hamkorlik bo‘yicha fikringiz bo‘lsa, email orqali
                  yoki quyidagi formadan yozib qoldirishingiz mumkin.
                </p>

                <div className="direct-links">
                  <button type="button" className="copy-row" onClick={handleCopy}>
                    <span className="copy-email">gulomjon.dev@example.com</span>
                    <span className="mono-label">{copied ? 'Nusxalandi' : 'Nusxalash'}</span>
                  </button>

                  <div className="social-links">
                    <a href="https://github.com/gulomjon-dev" target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                    <a href="https://t.me/gulomjon_dev" target="_blank" rel="noreferrer">
                      Telegram ↗
                    </a>
                  </div>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="c-name">Ismingiz</label>
                  <input
                    id="c-name"
                    type="text"
                    placeholder="Masalan, Sardor"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    type="email"
                    placeholder="siz@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label htmlFor="c-msg">Xabar</label>
                  <textarea
                    id="c-msg"
                    rows="4"
                    placeholder="Loyiha yoki savolingiz haqida qisqacha yozing..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <div className="form-bottom">
                  <button type="submit" className="btn-solid">Yuborish</button>
                  {sentNotice && <span className="form-notice">{sentNotice}</span>}
                </div>
              </form>
            </div>
          </FadeIn>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>© 2026 Bozorboyev G'ulomjon</span>
          <span className="mono-label">Toshkent, O‘zbekiston</span>
        </div>
      </footer>

      {/* Loyiha tafsilotlari oynasi */}
      {activeProject && (
        <div className="modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-top">
              <div>
                <span className="mono-label">
                  {activeProject.year} · {activeProject.category}
                </span>
                <h3>{activeProject.title}</h3>
              </div>
              <button
                type="button"
                className="close-btn"
                onClick={() => setActiveProject(null)}
                aria-label="Yopish"
              >
                ✕
              </button>
            </div>

            <div className="modal-preview">
              <ProjectMockup type={activeProject.mockup} />
            </div>

            <div className="modal-content">
              <p>{activeProject.details}</p>

              <h4>Nimalar qilingan</h4>
              <ul>
                {activeProject.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <div className="modal-actions">
                <a href={activeProject.demoUrl} className="btn-solid">Jonli ko‘rish</a>
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  GitHub kodi ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
