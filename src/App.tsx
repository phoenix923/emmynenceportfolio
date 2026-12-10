import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import heroPortrait from './assets/display-picture.jpeg'
import studioPortrait from './assets/studio-portrait.jpg'
import './App.css'

const navigation = ['Start', 'Portfolio']

const capabilityItems = [
  'Webflow',
  'WordPress',
  'GoHighLevel',
  'Payment Gateways',
  'CRM Integration',
  'Lead Capture',
  'Custom Animation',
  'E-Commerce',
]

const services = [
  {
    number: '01',
    title: 'Custom Webflow Engineering',
    description:
      'Tailored, responsive web systems built from scratch with custom animations, semantic structure and performance budgets that hold under load.',
  },
  {
    number: '02',
    title: 'Marketing & Conversion Systems',
    description:
      'GoHighLevel forms, cold-email capture flows and CRM pipelines wired directly into the site so every visit becomes measurable pipeline.',
  },
  {
    number: '03',
    title: 'E-Commerce & Logistics Platforms',
    description:
      'Payment gateway connections, transport booking flows and client portals engineered for real transactions, not demos.',
  },
]

const portfolioItems = [
  {
    name: 'Calloway Credit',
    category: 'Unified Workspace',
    href: 'https://callowaycredit.com/',
    thumbnail: 'https://image.thum.io/get/width/1200/crop/700/noanimate/https://callowaycredit.com/',
    accent: 'linear-gradient(135deg, #ffcf70, #ff7b72 58%, #f2558f)',
  },
  {
    name: 'Cleartrac Solutions',
    category: 'Credit Optimization',
    href: 'https://cleartracsolutions.com/',
    thumbnail: 'https://image.thum.io/get/width/1200/crop/700/noanimate/https://cleartracsolutions.com/',
    accent: 'linear-gradient(135deg, #7be7da, #25bfc0 55%, #2485d8)',
  },
  {
    name: 'Credition',
    category: 'Fintech',
    href: 'https://credition.us/',
    thumbnail: 'https://image.thum.io/get/width/1200/crop/700/noanimate/https://credition.us/',
    accent: 'linear-gradient(135deg, #b6e36b, #53c878 55%, #1c9d9a)',
  },
  {
    name: 'Cradexa',
    category: 'Corporate',
    href: 'https://www.cradexa.com/',
    thumbnail: 'https://image.thum.io/get/width/1200/crop/700/noanimate/https://www.cradexa.com/',
    accent: 'linear-gradient(135deg, #b9a7ff, #7974e8 55%, #4358bf)',
  },
  {
    name: 'Powerhouse Logistics',
    category: 'Equipment & Machinery Transport',
    href: 'https://powerhouselogistics.info/',
    thumbnail: 'https://image.thum.io/get/width/1200/crop/700/noanimate/https://powerhouselogistics.info/',
    accent: 'linear-gradient(135deg, #ff9e76, #f05e68 55%, #bd3e8f)',
  },
  {
    name: 'Daniel Institute',
    category: 'Education & Community',
    href: 'https://client-website-emmynence.my.canva.site/daniel-institute',
    thumbnail: 'https://image.thum.io/get/width/1200/crop/700/noanimate/https://client-website-emmynence.my.canva.site/daniel-institute',
    accent: 'linear-gradient(135deg, #8ed8ff, #5c96ed 55%, #6559c8)',
  },
  {
    name: 'Figma Design for NGO Company',
    category: 'Website Design Assessment',
    href: 'https://www.figma.com/design/ajmzP9gWmLECaqTPmdghxp/website-design-assessment?node-id=1203-6&t=MeQj1a2qoPH71yvy-0',
    thumbnail: 'https://image.thum.io/get/width/1200/crop/700/noanimate/https://www.figma.com/design/ajmzP9gWmLECaqTPmdghxp/website-design-assessment',
    accent: 'linear-gradient(135deg, #ffc6e5, #b89af8 55%, #6e88eb)',
  },
]

const funnelSystems = ['GHL Funnel System I', 'GHL Funnel System II', 'GHL Funnel System III']

const studioFeatures = [
  {
    title: 'Full-Stack Execution',
    description:
      'Visual design, marketing tooling, lead capture and payment integration delivered as one system.',
  },
  {
    title: 'Rapid High-Value Delivery',
    description:
      'Fast turnaround with efficient workflows and crisp execution from brief to launch.',
  },
  {
    title: 'Enterprise Craftsmanship',
    description:
      'Premium builds designed to elevate visual authority and scale business goals.',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

function LogoMark() {
  return (
    <div className="brand-lockup">
      <div className="logo-badge">E</div>
      <div className="brand-copy">
        <div className="wordmark">EMMYNENCE</div>
        <div className="wordmark submark">Global Design</div>
      </div>
    </div>
  )
}

function ServiceCard({ item }: { item: (typeof services)[number] }) {
  return (
    <motion.article
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="service-card group"
    >
      <div className="service-number">{item.number}</div>
      <h3 className="service-title">{item.title}</h3>
      <p className="service-description">{item.description}</p>
    </motion.article>
  )
}

function PortfolioCard({ item }: { item: (typeof portfolioItems)[number] }) {
  return (
    <motion.a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="portfolio-card"
    >
      <div className="portfolio-visual" style={{ background: item.accent }}>
        <img
          className="portfolio-thumbnail"
          src={item.thumbnail}
          alt={`${item.name} website preview`}
          loading="lazy"
          decoding="async"
        />
        <div className="portfolio-tint" style={{ background: item.accent }} />
        <div className="portfolio-visual-grid" />
      </div>
      <div className="portfolio-meta">
        <div>
          <h3>{item.name}</h3>
          <p>{item.category}</p>
        </div>
        <span className="visit-link">
          Visit <ArrowUpRight size={16} />
        </span>
      </div>
    </motion.a>
  )
}

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a href="#top" aria-label="Go to top" className="nav-brand">
            <LogoMark />
          </a>

          <div className="nav-links">
            {navigation.map((item) => (
              <a key={item} href={item === 'Start' ? '#top' : '#work'}>
                {item}
              </a>
            ))}
            <a href="#contact" className="nav-cta">
              Commission a Build
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="hero-copy"
          >
            <p className="eyebrow">Independent design, with a personal touch</p>
            <h1>
              Good work should
              <span>feel like you.</span>
            </h1>
            <p className="hero-description">
              I’m Olatunji, a web designer and developer who brings thoughtful design and
              practical technology together. I build warm, polished websites that help
              good businesses make a confident first impression—and make it easy for
              people to take the next step.
            </p>

            <div className="cta-row">
              <a href="#contact" className="primary-button">
                Let’s talk about your project <ArrowRight size={17} />
              </a>
              <a href="#work" className="secondary-button">
                See selected work
              </a>
            </div>

            <div className="stat-row">
              <div className="stat-item">
                <span>5+</span>
                <small>Years Building</small>
              </div>
              <div className="stat-item">
                <span>15+</span>
                <small>Live Platforms</small>
              </div>
              <div className="stat-item">
                <span>100%</span>
                <small>Custom Engineered</small>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual-wrap"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <div className="hero-visual">
              <img
                className="hero-image"
                src={heroPortrait}
                alt="Olatunji Emmanuel, founder of Emmynence Global Design"
                fetchPriority="high"
              />
              <div className="portrait-note">
                <span className="portrait-note-mark" aria-hidden="true">E</span>
                <span>
                  <strong>Olatunji Emmanuel</strong>
                  <small>Designer, developer &amp; your collaborator</small>
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="capability-strip" aria-label="Capabilities">
          {capabilityItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </section>

        <section className="content-section" aria-labelledby="offerings-title">
          <p className="section-label">Core Offerings</p>
          <h2 id="offerings-title">A good-looking website should work hard, too.</h2>
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} item={service} />
            ))}
          </div>
        </section>

        <section id="work" className="content-section portfolio-section" aria-labelledby="work-title">
          <div className="section-header">
            <div>
              <p className="section-label">Selected Work</p>
              <h2 id="work-title">A few projects I’m proud of.</h2>
            </div>
            <p className="section-intro">
              A small selection of the businesses I’ve helped show up clearly, connect with
              their customers and grow online.
            </p>
          </div>

          <div className="portfolio-grid">
            {portfolioItems.map((item) => (
              <PortfolioCard key={item.name} item={item} />
            ))}
          </div>

          <div className="funnel-block">
            <p className="funnel-label">GoHighLevel Funnel Systems</p>
            <div className="funnel-grid">
              {funnelSystems.map((item, index) => (
                <motion.a
                  key={item}
                  href={
                    index === 0
                      ? 'https://app.gohighlevel.com/v2/preview/AqQVi3XMcCZ8W0BpLXNs?notrack=true'
                      : index === 1
                        ? 'https://app.gohighlevel.com/v2/preview/vCyZpjU1DtRFDE8ymAhn?notrack=true'
                        : 'https://app.gohighlevel.com/v2/preview/qZZyzvuJALBptwj5VxTK'
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="funnel-card"
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  <span>{item}</span>
                  <ArrowUpRight size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section className="studio-section" aria-labelledby="studio-title">
          <div className="portrait-panel">
            <div className="portrait-glow" />
            <img
              src={studioPortrait}
              alt="Olatunji Emmanuel outdoors in a suit"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="studio-copy">
            <p className="section-label">A real person behind the pixels</p>
            <h2 id="studio-title">Hello, I’m Olatunji.</h2>
            <p className="bio-copy">
              For more than five years, I’ve helped people turn big ideas into thoughtful,
              easy-to-use websites. I care about the little details, but just as much
              about listening, keeping the process clear and making something that feels
              right for the people behind the business.
            </p>

            <div className="feature-list">
              {studioFeatures.map((feature) => (
                <div key={feature.title} className="feature-item">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="cta-section" aria-labelledby="cta-title">
          <div className="cta-panel">
            <p className="section-label">Begin</p>
            <h2 id="cta-title">Have something good in mind?</h2>
            <p>
              Tell me a little about your idea. I’ll get back to you personally and we can
              figure out the right next step together.
            </p>

            <div className="cta-actions">
              <a href="mailto:olatunjiemmanuel088@gmail.com?subject=Project%20Inquiry" className="primary-button">
                Email Me <ArrowRight size={17} />
              </a>
              <a href="tel:+2348076627006" className="secondary-link">
                +234 807 662 7006
              </a>
            </div>

            <p className="location-line">Obafemi Awolowo University, Ile-Ife, Osun State</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <LogoMark />
          <div className="footer-contact">
            <a href="mailto:olatunjiemmanuel088@gmail.com">olatunjiemmanuel088@gmail.com</a>
            <a href="tel:+2348076627006">+234 807 662 7006</a>
          </div>
        </div>
        <div className="footer-tagline">Architecting Digital Eminence</div>
      </footer>
    </div>
  )
}

export default App
