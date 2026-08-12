import { useEffect, useState } from 'react';

const TechBadge = ({ name }) => {
  const isObj = typeof name !== 'string';
  const displayName = isObj ? name.name : name;
  const logoFile = isObj ? name.logo : null;

  const iconMap = {
    HTML5: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 2l1.6 18 6.4 2 6.4-2L20 2H4Zm13.1 6H9.5l.2 2.4h7.2l-.6 6.9-4.1 1.2-4.1-1.2-.3-3.4h2l.1 1.7 2.3.6 2.3-.6.2-2.6H7.6l-.5-5.9h12.9l-.2 2.5Z" />
      </svg>
    ),
    CSS3: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 2l1.5 17.2L12 22l6.5-2.8L20 2H4Zm13.2 6.2H8.8l.2 2.5h7.8l-.6 6.8-4.4 1.3-4.4-1.3-.2-2.5h2.1l.1 1.2 2.4.7 2.4-.7.3-3.6H7.5l-.5-5.7h12.7l-.5 2.5Z" />
      </svg>
    ),
    JavaScript: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 2h18v20H3V2Zm3 3v14h12V5H6Zm9 3h-2v8h2v-3h2v3h2V8h-2v3h-2V8Zm-7 2h2v1H8v6h2v-2h2v2h2v-6h2v-2H8v2Z" />
      </svg>
    ),
    Leadership: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM4 13c0-2.2 1.8-4 4-4h8c2.2 0 4 1.8 4 4v5H4v-5Zm2 1v3h12v-3H6Z" />
      </svg>
    ),
    MongoDB: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2c2.2 2.6 4.2 5.4 4.2 8.4 0 2.5-1.4 4.7-3.6 6.1-2.2-1.4-3.6-3.6-3.6-6.1C7.8 7.4 9.8 4.6 12 2Zm0 3.2c-1.1 1.5-2.1 3.2-2.1 5.2 0 1.5.8 2.8 2.1 3.7 1.3-.9 2.1-2.2 2.1-3.7 0-2-1-3.7-2.1-5.2Z" />
      </svg>
    ),
    'MongoDB Atlas': (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2c2.2 2.6 4.2 5.4 4.2 8.4 0 2.5-1.4 4.7-3.6 6.1-2.2-1.4-3.6-3.6-3.6-6.1C7.8 7.4 9.8 4.6 12 2Zm0 3.2c-1.1 1.5-2.1 3.2-2.1 5.2 0 1.5.8 2.8 2.1 3.7 1.3-.9 2.1-2.2 2.1-3.7 0-2-1-3.7-2.1-5.2Z" />
      </svg>
    ),
    GitHub: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.9 9.7.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.3-1.2.6-1.5-2.2-.2-4.6-1.1-4.6-4.9 0-1.1.4-2 .9-2.7-.1-.2-.4-1.1.1-2.3 0 0 .8-.3 2.7 1 .8-.2 1.7-.3 2.6-.3.9 0 1.8.1 2.6.3 1.9-1.3 2.7-1 2.7-1 .5 1.2.2 2.1.1 2.3.6.7.9 1.6.9 2.7 0 3.8-2.3 4.7-4.5 4.9.3.3.6.9.6 1.8v2.7c0 .3.2.6.7.5 4-1.4 6.9-5.2 6.9-9.7C22 6.6 17.5 2 12 2Z" />
      </svg>
    ),
    Render: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 4h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm2 3v2h6V7H9Zm-1 4v2h8v-2H8Zm1 4v2h4v-2H9Z" />
      </svg>
    ),
    MySQL: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm2 4v2h8V6H8Zm0 4v2h8v-2H8Zm0 4v2h5v-2H8Z" />
      </svg>
    ),
    CMD: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2 3v2h4V8H6Zm6 4h6v2h-6v-2Z" />
      </svg>
    ),
    React: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5.2c-2.5 0-4.8 1.3-6.2 3.3A6.8 6.8 0 0 0 5.5 15a6.8 6.8 0 0 0 6.5 3.8c2.5 0 4.8-1.3 6.2-3.3A6.8 6.8 0 0 0 18.5 9 6.8 6.8 0 0 0 12 5.2Zm0 2.2a2.9 2.9 0 1 1 0 5.8 2.9 2.9 0 0 1 0-5.8Zm0 1.2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z" />
      </svg>
    ),
    'Node.js': (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2 4 6v12l8 4 8-4V6l-8-4Zm0 2.2 6 3v11.6l-6 3-6-3V7.2l6-3Zm-2 4h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1v2h-2v-2H10a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Zm0 2v2h4v-2h-4Z" />
      </svg>
    ),
    'Responsive Design': (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4v2h2v2H7v-2h2v-2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 4v6h14V7H5Z" />
      </svg>
    ),
    'VS Code': (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16.8 3 9.5 10.2 5 7 3 8.2v7.6L5 17l4.5-3.2L16.8 21 21 19.2V4.8L16.8 3Zm0 3.2v11.6L13 12 16.8 6.2Z" />
      </svg>
    ),
    Traee: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3h10a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 11h10a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Zm2 2v2h6v-2H9Zm-2-8v2h2V8H7Z" />
      </svg>
    ),
    'Antigravity.kero': (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2c3.3 0 6 2.7 6 6 0 2.4-1.4 4.4-3.4 5.4L13 17h-2l-.6-3.6A6.1 6.1 0 0 1 6 8c0-3.3 2.7-6 6-6Zm0 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      </svg>
    ),
    Terminal: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m5 6 5 6-5 6m7 0h7" />
      </svg>
    )
  };

  const svgIcon = iconMap[displayName];
  const icon = logoFile ? (
    <img src={new URL(`./${logoFile}`, import.meta.url)} alt={displayName} className="tech-img" />
  ) : svgIcon || <span>{displayName?.charAt(0).toUpperCase() || '?'}</span>;

  return (
    <div className="skill-card">
      <div className="tech-icon">{icon}</div>
      <span>{displayName}</span>
    </div>
  );
};

function App() {
  const [portfolio, setPortfolio] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [theme, setTheme] = useState(() => window.localStorage.getItem('portfolioTheme') || 'dark');
  const [accentTheme, setAccentTheme] = useState(() => window.localStorage.getItem('portfolioAccent') || 'orange');
  const [showCustomizer, setShowCustomizer] = useState(false);

  useEffect(() => {
    fetch('/api/portfolio')
      .then((response) => response.json())
      .then(setPortfolio)
      .catch(() => setStatusMessage('Unable to load portfolio data.'));
  }, []);

  useEffect(() => {
    window.localStorage.setItem('portfolioTheme', theme);
    window.localStorage.setItem('portfolioAccent', accentTheme);
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.accent = accentTheme;
  }, [theme, accentTheme]);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'tools', 'projects', 'education', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-28% 0px -55% 0px'
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [portfolio]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatusMessage('');
    setIsSubmitting(true);

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    const data = await response.json();
    if (response.ok) {
      setStatusMessage(data.message);
      setForm({ name: '', email: '', message: '' });
    } else {
      setStatusMessage(data.error || 'Unable to send message yet.');
    }

    setIsSubmitting(false);
  };

  if (!portfolio) {
    return <div className="loading">Loading portfolio…</div>;
  }

  const whatsappLink = portfolio.contact.whatsapp || `https://wa.me/91${portfolio.contact.phone.replace(/\D/g, '')}`;

  return (
    <div className="page-shell">
      <header className="site-header">
        <a href="#home" className="logo">
          <span>●</span> {portfolio.name}
        </a>
        <div className="header-main">
          <nav>
            <a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a>
            <a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a>
            <a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a>
            <a href="#tools" className={activeSection === 'tools' ? 'active' : ''}>Tools</a>
            <a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
            <a href="#education" className={activeSection === 'education' ? 'active' : ''}>Education</a>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
          </nav>
          
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Hi, I'm</p>
            <h1>{portfolio.name}</h1>
            <p className="hero-lead">{portfolio.description}</p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Contact Me
              </a>
              <a href="#projects" className="btn btn-outline">
                View Projects
              </a>
            </div>
            <div className="social-row">
              <a href={portfolio.contact.linkedin} target="_blank" rel="noreferrer" className="social-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5Zm.02 4.5H0V24h5V8zm7.5 0h-4.5V24h5V15.5c0-4.2 5-4.5 5 0V24h5V14.2c0-7.5-8-7.2-10.5-3.5V8z" fill="currentColor" />
                </svg>
                LinkedIn
              </a>
              <a href={`mailto:${portfolio.contact.email}`} className="social-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 4H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 2L12 13 2 6h20Zm-20 12V8l10 6 10-6v10H2Z" fill="currentColor" />
                </svg>
                Gmail
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="social-link whatsapp-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2.5A9.53 9.53 0 0 0 3.2 11.87c0 1.65.43 3.27 1.24 4.7L2.1 20l3.6-1.1a9.48 9.48 0 0 0 6.34 2.2h.01c5.24 0 9.5-4.26 9.5-9.5 0-2.54-1-4.95-2.8-6.76A9.51 9.51 0 0 0 12.04 2.5Zm0 16.89h-.01a7.88 7.88 0 0 1-3.9-1.06l-.28-.16-2.14.66.68-2.08-.18-.28a7.87 7.87 0 0 1-1.23-4.22c0-4.35 3.54-7.89 7.9-7.89a7.88 7.88 0 0 1 5.6 2.39 7.88 7.88 0 0 1 2.32 5.6c0 4.36-3.53 7.9-7.89 7.9Zm4.33-5.93c-.24-.12-1.4-.69-1.62-.77-.22-.08-.38-.12-.54.12-.16.24-.62.77-.77.92-.14.16-.28.17-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.015-.37.1-.49.11-.1.24-.27.36-.4.12-.13.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.53-1.28-.73-1.76-.19-.47-.39-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2.01 0 1.19.86 2.33.98 2.49.12.16 1.69 2.58 4.1 3.61.57.25 1.02.4 1.37.51.57.18 1.09.16 1.5.09.46-.07 1.4-.57 1.6-1.12.2-.55.2-1.02.14-1.12-.06-.1-.22-.16-.46-.28Z" fill="currentColor" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          <aside className="hero-card">
            <div className="hero-card-inner">
              <p className="hero-role">Available for freelance and modern web projects</p>
              <div className="hero-status">
                <span>Currently: {portfolio.currentInternship.status} at {portfolio.currentInternship.company}</span>
                <span>Location: {portfolio.currentInternship.location}</span>
              </div>
              <div className="hero-stats">
                <span>React</span>
                <span>Node.js</span>
                <span>Responsive UI</span>
              </div>
            </div>
          </aside>
        </section>

        <section id="about" className="section-block">
          <h2>About</h2>
          <p className="about-text">
            I am interning at Diginext Digital Marketing in Jabalpur. I work on marketing websites, backend APIs, and client-ready web designs while building real deployment experience.
          </p>
        </section>

        <section id="skills" className="section-block">
          <h2>Skills</h2>
          <div className="grid-card-list">
            {portfolio.skills.map((skill) => (
              <TechBadge key={skill} name={skill} />
            ))}
          </div>
        </section>

        <section id="tools" className="section-block">
          <h2>Tools</h2>
          <div className="grid-card-list">
            {portfolio.tools.map((tool) => (
              <TechBadge key={tool} name={tool} />
            ))}
          </div>
        </section>

        <section id="projects" className="section-block">
          <h2>Projects</h2>
          <div className="grid-card-list">
            {portfolio.projects.map((project, index) => {
              let imgSrc = null;
              if (project.image) {
                if (project.image.startsWith('http') || project.image.startsWith('/')) {
                  imgSrc = project.image;
                } else {
                  imgSrc = new URL(`./${project.image}`, import.meta.url);
                }
              }

              return (
                <article key={`${project.title}-${index}`} className="project-card">
                  {imgSrc ? (
                    <div className="project-media">
                      <img src={imgSrc} alt={`${project.title} preview`} className="project-thumb" />
                    </div>
                  ) : (
                    <div className="project-media placeholder">
                      <img src={new URL('./project-placeholder.svg', import.meta.url)} alt="placeholder" className="project-thumb" />
                    </div>
                  )}
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                      View
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="education" className="section-block">
          <h2>Education</h2>
          {portfolio.education.map((item) => (
            <div key={item.institution} className="education-card">
              <h3>{item.institution}</h3>
              <p>{item.degree}</p>
              <span>{item.year}</span>
            </div>
          ))}
        </section>

        <section id="contact" className="section-block">
          <h2>Contact Me</h2>
          <div className="contact-grid">
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input type="text" name="name" value={form.name} onChange={handleChange} required />
              </label>
              <label>
                Email
                <input type="email" name="email" value={form.email} onChange={handleChange} required />
              </label>
              <label>
                Message
                <textarea name="message" value={form.message} onChange={handleChange} rows="5" required />
              </label>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              {statusMessage && <p className="status-text">{statusMessage}</p>}
            </form>

            <div className="contact-card">
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a>
              </p>
              <p>
                <strong>Phone:</strong>{' '}
                <a href={`tel:${portfolio.contact.phone}`}>{portfolio.contact.phone}</a>
              </p>
              <p>
                <strong>Location:</strong> {portfolio.contact.location}
              </p>
              <p>
                <strong>LinkedIn:</strong>{' '}
                <a href={portfolio.contact.linkedin} target="_blank" rel="noreferrer">
                  View Profile
                </a>
              </p>
              <p>
                <strong>WhatsApp:</strong>{' '}
                <a href={whatsappLink} target="_blank" rel="noreferrer">
                  Chat Now
                </a>
              </p>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <div className="page-shell-footer">
            <div className="footer-columns">
              <div className="footer-column">
                <h4>Ayush Dwivedi</h4>
                <p>Interning at Diginext Digital Marketing — Jabalpur</p>
                <p>Focused on building polished, responsive experiences with modern web technologies.</p>
              </div>

              <div className="footer-column">
                <h4>Quick Links</h4>
                <nav className="footer-nav">
                  <a href="#home">Home</a>
                  <a href="#projects">Projects</a>
                  <a href="#contact">Contact</a>
                </nav>
              </div>

              <div className="footer-column">
                <h4>Contact</h4>
                <p>
                  <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a>
                </p>
                <p>
                  <a href={`tel:${portfolio.contact.phone}`}>{portfolio.contact.phone}</a>
                </p>
              </div>
            </div>

            <div className="copyright">
              <span>© {new Date().getFullYear()} {portfolio.name}</span>
              <span>Built with React + Vite</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Theme Customizer — bottom-right corner */}
      <div className="theme-fab-wrapper">
        <button
          type="button"
          className="customizer-toggle"
          onClick={() => setShowCustomizer((s) => !s)}
          aria-label="Open theme customizer"
        >
          🎨
        </button>

        {showCustomizer && (
          <div className="customizer-panel" role="dialog" aria-label="Theme customizer">
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12}}>
              <h3 style={{margin: 0, color: 'white', fontSize: '1rem'}}>Theme Customizer</h3>
              <button type="button" className="close-button" onClick={() => setShowCustomizer(false)} aria-label="Close customizer">×</button>
            </div>

            <div className="customizer-section">
              <label className="section-label">Theme</label>
              <div className="customizer-toggle-row" data-theme={theme}>
                <button
                  type="button"
                  className={`customizer-option ${theme === 'light' ? 'active' : ''}`}
                  onClick={() => setTheme('light')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6.76 4.84l-1.8-1.79L3.17 4.85l1.79 1.79 1.8-1.8zM1 13h3v-2H1v2zm10 9h2v-3h-2v3zm9-9v-2h-3v2h3zM17.24 4.84l1.8-1.79 1.79 1.79-1.79 1.79-1.8-1.79zM12 7a5 5 0 100 10 5 5 0 000-10z" fill="currentColor"/></svg>
                  <span style={{marginLeft:6}}>Light</span>
                </button>
                <button
                  type="button"
                  className={`customizer-option ${theme === 'dark' ? 'active' : ''}`}
                  onClick={() => setTheme('dark')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21.64 13.05A9 9 0 1110.95 2.36 7 7 0 0021.64 13.05z" fill="currentColor"/></svg>
                  <span style={{marginLeft:6}}>Dark</span>
                </button>
              </div>
            </div>

            <div className="customizer-section">
              <label className="section-label">Accent Color</label>
              <div className="theme-palette">
                {[
                  { key: 'orange', label: 'Orange', color: '#ff7a00' },
                  { key: 'blue', label: 'Blue', color: '#2f8bff' },
                  { key: 'green', label: 'Green', color: '#16a34a' },
                  { key: 'purple', label: 'Purple', color: '#8b5cf6' },
                  { key: 'rose', label: 'Rose', color: '#ef4444' },
                  { key: 'teal', label: 'Teal', color: '#14b8a6' }
                ].map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    className={`theme-swatch ${accentTheme === option.key ? 'active' : ''}`}
                    onClick={() => setAccentTheme(option.key)}
                    aria-label={`Switch to ${option.label} accent theme`}
                  >
                    <span className="swatch-inner" style={{background: option.color, width: 36, height: 36, borderRadius: '50%'}} />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
