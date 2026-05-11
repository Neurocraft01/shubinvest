'use client'

import { useEffect, useState } from 'react'
import Nav from '@/components/Nav'
import PricingModal from '@/components/PricingModal'
import {
  FlaskConical, Ruler, BookOpen, Clock, ShieldCheck, Target,
  ArrowRight, ExternalLink, FileText, AlertCircle, Scale, ScrollText,
  Building2, Phone, Mail, TrendingUp, Award, Users, CheckCircle,
  ChevronDown, Star, Zap
} from 'lucide-react'
import styles from './page.module.css'

const PLANS = [
  {
    id: 'beginner',
    name: 'Beginner Access',
    price: 99,
    period: '/month',
    desc: 'Perfect for getting started with structured, research-driven insights.',
    badge: null,
    ctaText: 'Get Started',
    features: [
      'Stock market fundamentals',
      'Daily insights in simple language',
      'Step-by-step learning guides',
      'Foundation building framework',
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced Community',
    price: 999,
    period: '/month',
    desc: 'Deeper insights with priority access, community calls, and reviews.',
    badge: 'Popular',
    featured: true,
    ctaText: 'Join Community',
    features: [
      'Weekly research & analysis calls',
      'Portfolio guidance & review',
      'Direct 1-on-1 support',
      'Advanced investor framework',
    ],
  },
]

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS[0] | null>(null)

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    // Animate chart bars on load
    const timer = setTimeout(() => {
      const bars = document.querySelectorAll(`.${styles.bar}`)
      bars.forEach((bar: any, i) => {
        const h = bar.dataset.height
        bar.style.height = '0%'
        setTimeout(() => { bar.style.height = h }, 200 + i * 100)
      })
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Nav />

      <main id="main">

        {/* ── HERO ── */}
        <section id="home" className={styles.hero} aria-labelledby="hero-heading">
          <div className={styles.heroLeft}>
            <div className={styles.heroBadge} role="img" aria-label="SEBI Registered Research Analyst">
              <Award size={13} strokeWidth={2.5} />
              SEBI Registered · INH000016913
            </div>

            <h1 id="hero-heading" className={styles.heroHeadline}>
              Markets are not<br />difficult.<br />
              They lack <em>structure.</em>
            </h1>

            <p className={styles.heroSubline}>
              ShubInvests provides research-driven market insights designed to help young and retail investors think clearly, act with discipline, and build long-term wealth — without the noise.
            </p>

            <div className={styles.heroCtas}>
              <a href="#about" className="btn-primary">
                Meet the Analyst <ArrowRight size={16} />
              </a>
              <a href="#investor-support" className="btn-secondary">
                Investor Resources
              </a>
            </div>

            <div className={styles.heroStats} aria-label="Key facts">
              <div className={styles.statItem}>
                <span className={styles.statNum}>2024</span>
                <span className={styles.statLabel}>SEBI Registered Since</span>
              </div>
              <div className={styles.statDivider} aria-hidden="true" />
              <div className={styles.statItem}>
                <span className={styles.statNum}>Perpetual</span>
                <span className={styles.statLabel}>Registration Validity</span>
              </div>
              <div className={styles.statDivider} aria-hidden="true" />
              <div className={styles.statItem}>
                <span className={styles.statNum}>Small &amp; Mid</span>
                <span className={styles.statLabel}>Cap Research Focus</span>
              </div>
            </div>
          </div>

          <div className={styles.heroRight} aria-hidden="true">
            <div className={styles.heroVisual}>
              <div className={styles.chartCard}>
                <div className={styles.chartHeader}>
                  <div>
                    <div className={styles.chartTitle}>Structured Research</div>
                    <div className={styles.chartValue}>Clarity</div>
                  </div>
                  <div className={styles.chartChange}>
                    <TrendingUp size={12} />
                    +Discipline
                  </div>
                </div>
                <div className={styles.chartBars} role="img" aria-label="Decorative chart">
                  {[35, 52, 44, 68, 57, 74, 88, 95].map((h, i) => (
                    <div
                      key={i}
                      className={`${styles.bar} ${i >= 6 ? styles.barActive : ''}`}
                      data-height={`${h}%`}
                      style={{ height: 0, transition: `height 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.2 + i * 0.1}s` }}
                    />
                  ))}
                </div>
                <div className={styles.quoteCard}>
                  <p className={styles.quoteText}>"Most investors don't fail because markets are difficult — they fail because they lack structure."</p>
                  <p className={styles.quoteAttr}>— Shubham Shirkar, ShubInvests</p>
                </div>
              </div>

              <div className={styles.floatingBadge} style={{ animationDelay: '0.8s' }}>
                <ShieldCheck size={14} color="var(--gold)" />
                <span>SEBI Certified</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── MARQUEE ── */}
        <div className="marquee-wrapper" aria-hidden="true">
          <div className="marquee-track">
            {[...Array(2)].map((_, rep) =>
              ['SEBI Registered · INH000016913', 'Equity Research · SMALL & MID CAP', 'Structured Investing · RESEARCH-DRIVEN', 'Financial Education · RETAIL INVESTORS', 'Clarity Over Noise · SHUBINVESTS'].map((item, i) => (
                <div key={`${rep}-${i}`} className="marquee-item">
                  <div className="marquee-dot" />
                  {item.split(' · ').map((part, pi) => pi === 0 ? <span key={pi}>{part}</span> : <span key={pi} style={{ color: 'rgba(255,255,255,0.5)' }}>· {part}</span>)}
                </div>
              ))
            )}
          </div>
        </div>

        {/* ── ABOUT ── */}
        <section id="about" className={styles.about} aria-labelledby="about-heading">
          <div className={`${styles.aboutPortrait} reveal-left`}>
            <div className={styles.portraitFrame}>
              <div className={styles.portraitInitials} aria-hidden="true">SGS</div>
              <div className={styles.certBadge}>
                <Award size={11} strokeWidth={2.5} />
                SEBI Reg.
              </div>
              <div className={styles.portraitOverlay}>
                <div className={styles.portraitName}>Shubham Ganesh Shirkar</div>
                <div className={styles.portraitTitle}>SEBI Registered Research Analyst</div>
                <div className={styles.portraitReg}>INH000016913 · Since June 25, 2024</div>
              </div>
            </div>
          </div>

          <div className={`${styles.aboutContent} reveal-right`}>
            <div className="section-label">About the Analyst</div>
            <h2 id="about-heading" className="section-title">Built on discipline,<br />not shortcuts.</h2>
            <p className="section-sub">
              My journey into markets didn't begin with quick wins. Like many beginners, I started with confusion — too much information, too many opinions, no clear direction. That experience shaped my belief: most investors struggle not because markets are complex, but because they lack a structured approach.
            </p>

            <div className={styles.principleBox} role="blockquote">
              <div className={styles.principleLabel}>Core Principle</div>
              <p className={styles.principleText}>Clarity over noise. This platform is built for individuals serious about understanding the market, improving decision-making, and creating sustainable wealth over time.</p>
            </div>

            <ul className={styles.expertiseList} aria-label="Areas of expertise">
              {[
                'Small-cap & mid-cap equity research',
                'Structured, process-driven analysis',
                'Financial education for retail investors',
                'Long-term wealth building over speculation',
              ].map((item) => (
                <li key={item} className={styles.expertiseItem}>
                  <CheckCircle size={16} color="var(--gold)" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── PILLARS ── */}
        <section id="features" className={styles.features} aria-labelledby="features-heading">
          <div className={styles.featuresHeader}>
            <div>
              <div className="section-label">Our Approach</div>
              <h2 id="features-heading" className="section-title">Four pillars of<br />structured investing.</h2>
            </div>
            <p className="section-sub" style={{ maxWidth: 320 }}>Every insight we deliver is built on these principles — replacing noise with knowledge.</p>
          </div>

          <div className={styles.pillarsGrid} role="list">
            {[
              { num: '01', icon: <FlaskConical size={22} />, title: 'Research-First', desc: 'Every recommendation is grounded in rigorous fundamental analysis — not tips, trends, or social media noise. We read the data so you can invest with conviction.' },
              { num: '02', icon: <Ruler size={22} />, title: 'Structured Thinking', desc: 'Markets reward disciplined frameworks. We apply consistent processes to evaluate opportunities — removing emotion and anchoring decisions in logic.' },
              { num: '03', icon: <BookOpen size={22} />, title: 'Investor Education', desc: 'An informed investor is a confident investor. We break down complex financial concepts into practical, actionable knowledge that sticks.' },
              { num: '04', icon: <Clock size={22} />, title: 'Long-Term Patience', desc: 'Wealth is built over years, not weeks. Our focus is on opportunities that reward patience — particularly in the small-cap and mid-cap segments where real alpha lives.' },
              { num: '05', icon: <ShieldCheck size={22} />, title: 'Regulatory Integrity', desc: 'As a SEBI Registered Research Analyst (INH000016913), every piece of research adheres to regulatory guidelines — your interests are always protected.' },
              { num: '06', icon: <Target size={22} />, title: 'No Speculation', desc: 'No guaranteed return schemes. No profit-sharing models. No fixed return services. Just honest, transparent research to inform your own decisions.' },
            ].map((pillar, i) => (
              <article
                key={pillar.num}
                className={`${styles.pillarCard} reveal`}
                role="listitem"
                tabIndex={0}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className={styles.pillarNum} aria-hidden="true">{pillar.num}</div>
                <div className={styles.pillarIcon} aria-hidden="true">{pillar.icon}</div>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarDesc}>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── PRICING ── */}
        <section id="pricing" className="pricing-section" aria-labelledby="pricing-heading">
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Plans & Pricing</div>
            <h2 id="pricing-heading" className="section-title" style={{ textAlign: 'center' }}>
              Transparent. Simple.<br />Research-driven.
            </h2>
            <p className="section-sub" style={{ textAlign: 'center', margin: '0.75rem auto 0' }}>
              Choose the plan that fits your investment journey. All plans include SEBI-compliant research.
            </p>
          </div>

          <div className="pricing-grid">
            {PLANS.map((plan, i) => (
              <div
                key={plan.id}
                className={`pricing-card reveal ${(plan as any).featured ? 'featured' : ''}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                {plan.badge && <div className="pricing-badge">{plan.badge}</div>}
                <div className="pricing-plan">{plan.name}</div>
                <div className="pricing-price">
                  <span className="pricing-currency">₹</span>
                  <span className="pricing-amount">{plan.price}</span>
                  <span className="pricing-period">{plan.period}</span>
                </div>
                <p className="pricing-desc">{plan.desc}</p>
                <ul className="pricing-features">
                  {plan.features.map((f) => (
                    <li key={f} className="pricing-feature">
                      <span className="pricing-feature-dot">
                        <CheckCircle size={10} color="var(--gold)" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`btn-primary pricing-cta ${!(plan as any).featured ? 'btn-secondary' : ''}`}
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => setSelectedPlan(plan)}
                >
                  {(plan as any).ctaText} <ArrowRight size={15} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.78rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <ShieldCheck size={14} color="var(--gold)" />
            All plans are SEBI-compliant research services. No guaranteed returns or profit-sharing.
          </div>
        </section>

        {/* ── COMPLIANCE ── */}
        <section id="compliance" className={styles.compliance} aria-labelledby="compliance-heading">
          <div className="section-label" style={{ color: 'var(--gold-light)' }}>Regulatory Compliance</div>
          <h2 id="compliance-heading" className="section-title" style={{ color: 'var(--white)' }}>
            Fully SEBI compliant.<br />Transparently disclosed.
          </h2>
          <p className="section-sub" style={{ color: 'rgba(255,255,255,0.55)' }}>
            ShubInvests operates under a strict regulatory framework. Here's how we stay accountable.
          </p>

          <div className={`${styles.regDetail} reveal`} aria-label="SEBI registration details">
            {[
              { label: 'Registered Name', value: 'Shubham Shirkar' },
              { label: 'SEBI Reg. No.', value: 'INH000016913', mono: true },
              { label: 'Type', value: 'Individual' },
              { label: 'Validity', value: 'Perpetual · Since Jun 2024' },
            ].map((item) => (
              <div key={item.label}>
                <div className={styles.regItemLabel}>{item.label}</div>
                <div className={styles.regItemValue} style={(item as any).mono ? { fontFamily: 'DM Mono, monospace', color: 'var(--gold-light)' } : {}}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className={`${styles.complianceGrid} reveal`}>
            {[
              { tag: 'Research', icon: <FileText size={16} />, title: 'Educational & Research Nature', desc: 'All content is strictly research-based and educational. The Research Analyst does not execute trades on behalf of clients and will never ask for login credentials, OTPs, or sensitive financial information.' },
              { tag: 'Risk Disclosure', icon: <AlertCircle size={16} />, title: 'Market Risk Acknowledgment', desc: 'Investments in securities are subject to market risks. No assurance of profits or protection from losses is provided. Past performance does not guarantee future results.' },
              { tag: 'No AI', icon: <Users size={16} />, title: 'Human-Only Research', desc: 'No Artificial Intelligence tools are used in the preparation of research services. All analysis is conducted by a qualified, SEBI-registered human analyst.' },
              { tag: 'Data Protection', icon: <ShieldCheck size={16} />, title: 'Privacy & Data Security', desc: 'Reasonable security measures are implemented to protect your personal data from unauthorized access, misuse, or disclosure, in line with applicable regulations.' },
            ].map((card) => (
              <div key={card.tag} className={styles.complianceCard}>
                <div className={styles.complianceTag}>
                  {card.icon}
                  {card.tag}
                </div>
                <div className={styles.complianceCardTitle}>{card.title}</div>
                <p className={styles.complianceCardSub}>{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── INVESTOR SUPPORT ── */}
        <section id="investor-support" className={styles.support} aria-labelledby="support-heading">
          <div className="section-label">Investor Support</div>
          <h2 id="support-heading" className="section-title">Your rights.<br />Your resources.</h2>
          <p className="section-sub">SEBI mandates that every registered analyst makes investor resources easily accessible. Find everything you need below.</p>

          <div className={`${styles.helplineBox} reveal`} role="region" aria-label="Investor helpline">
            <div>
              <div className={styles.helplineLabel}>
                <Phone size={13} />
                SEBI Toll-Free Investor Helpline
              </div>
              <div className={styles.helplineNum}>1800 22 7575</div>
            </div>
            <a href="https://scores.sebi.gov.in/" className="btn-primary" target="_blank" rel="noopener noreferrer">
              File on SCORES <ExternalLink size={14} />
            </a>
          </div>

          <div className={`${styles.supportGrid} reveal`} role="list">
            {[
              { icon: <FileText size={18} />, label: 'Investor Charter', href: 'https://assets.zyrosite.com/MKsWrpSh4cSSBuBU/sebi-investor-charter-2-bZJXCydGqO8z4gGW.pdf' },
              { icon: <AlertCircle size={18} />, label: 'Grievance Redressal', href: 'https://assets.zyrosite.com/MKsWrpSh4cSSBuBU/escalation-matrix-e4hf0w8z0ypElx1o.pdf' },
              { icon: <Scale size={18} />, label: 'Complaint Status', href: 'https://assets.zyrosite.com/MKsWrpSh4cSSBuBU/feb-2026-w-B97ZLZc5PwBirr2w.pdf' },
              { icon: <Target size={18} />, label: 'SMART ODR Portal', href: 'https://smartodr.in/login' },
              { icon: <Building2 size={18} />, label: 'SEBI SCORES Login', href: 'https://scores.sebi.gov.in/' },
              { icon: <ScrollText size={18} />, label: 'ODR Circular', href: 'https://www.sebi.gov.in/legal/circulars/jul-2023/online-resolution-of-disputes-in-the-indian-securities-market_74794.html' },
            ].map((link) => (
              <a key={link.label} href={link.href} className={styles.supportLink} target="_blank" rel="noopener noreferrer" role="listitem">
                <span className={styles.supportLinkIcon}>{link.icon}</span>
                {link.label}
                <ExternalLink size={14} className={styles.supportLinkArrow} />
              </a>
            ))}
          </div>
        </section>

      </main>

      {/* ── DISCLAIMER ── */}
      <div className="disclaimer" role="complementary" aria-label="Important disclaimer">
        <div className="disclaimer-inner">
          <div className="disclaimer-label">Important Disclaimer</div>
          <p className="disclaimer-text">
            <strong>Important Disclaimer:</strong> Investments in the securities market are subject to market risks. Read all related documents carefully before investing. Registration granted by SEBI, enlistment with RAASB/BSE, and certification from NISM do not guarantee performance or assure returns to investors. The research and information provided are for educational purposes only and should not be considered investment advice. The Research Analyst does not execute trades on behalf of clients. All investment decisions are taken at the sole discretion of the client.
          </p>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer role="contentinfo">
        <div className="footer-inner">
          <div>
            <div className="footer-brand-name">ShubInvests</div>
            <p className="footer-brand-desc">A SEBI Registered Research Analyst platform focused on structured, research-driven market insights for young and retail investors.</p>
            <address style={{ fontStyle: 'normal', fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)', lineHeight: 1.65 }}>
              B/306, Maruti Prakruti Dham, Opp. Gauri Hall,<br />
              Manjarli, Badlapur West, Thane, Maharashtra – 421503<br />
              <a href="tel:+918422990105" style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>+91 8422990105</a><br />
              <a href="mailto:shuubham121@gmail.com" style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>shuubham121@gmail.com</a>
            </address>
          </div>
          <div>
            <div className="footer-col-title">Navigate</div>
            <ul className="footer-links">
              {[['Home', '/#home'], ['About', '/#about'], ['Our Approach', '/#features'], ['Pricing', '/#pricing'], ['Compliance', '/#compliance'], ['Investor Support', '/#investor-support'], ['About Me', '/about']].map(([label, href]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Legal</div>
            <ul className="footer-links">
              <li><a href="https://shubinvests.com/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a></li>
              <li><a href="https://shubinvests.com/terms-and-conditions" target="_blank" rel="noopener">Terms & Conditions</a></li>
              <li><a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener">SEBI SCORES</a></li>
              <li><a href="https://smartodr.in/login" target="_blank" rel="noopener">ODR Portal</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ShubInvests · Shubham Ganesh Shirkar · SEBI Reg. No. INH000016913</span>
          <span>SEBI Bhavan, Plot No. C4-A, Bandra-Kurla Complex, Mumbai – 400051</span>
        </div>
      </footer>

      {/* MODAL */}
      {selectedPlan && (
        <PricingModal
          plan={{ name: selectedPlan.name, price: selectedPlan.price, period: selectedPlan.period }}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </>
  )
}
