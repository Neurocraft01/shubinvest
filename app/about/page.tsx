'use client'

import { useEffect } from 'react'
import Nav from '@/components/Nav'
import {
  Award, TrendingUp, ShieldCheck, BookOpen, BarChart3,
  Building2, Phone, Mail, ExternalLink, CheckCircle,
  FileText, AlertCircle, Scale, Target, ScrollText
} from 'lucide-react'
import styles from './page.module.css'

export default function AboutPage() {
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

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Nav />

      <main id="main">
        {/* ── PAGE HERO ── */}
        <header className={styles.pageHero} aria-labelledby="page-title">
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <nav className={styles.heroBreadcrumb} aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">›</span>
                <span aria-current="page">About</span>
              </nav>

              <div className={styles.heroEyebrow} aria-hidden="true">
                About ShubInvests
              </div>

              <h1 id="page-title" className={styles.heroTitle}>
                Structured thinking<br />for <em>serious</em> investors.
              </h1>

              <blockquote className={styles.heroQuote}>
                <p>"Most investors don't fail because markets are difficult — they fail because they lack structure."</p>
              </blockquote>

              <div className={styles.heroBadgeRow} aria-label="Key credentials">
                <div className={`${styles.badge} ${styles.gold}`}>
                  <div className={styles.badgeDot} aria-hidden="true" />
                  SEBI Registered · INH000016913
                </div>
                <div className={styles.badge}>Individual Research Analyst</div>
                <div className={styles.badge}>Since June 2024</div>
              </div>
            </div>

            <div className={styles.heroProfile} aria-hidden="true">
              <div className={styles.profileCard}>
                <div className={styles.profileAvatar}>SGS</div>
                <div className={styles.profileName}>Shubham Ganesh Shirkar</div>
                <div className={styles.profileTitle}>SEBI Registered Research Analyst</div>
                <div className={styles.profileDetails}>
                  {[
                    ['Reg. No.', 'INH000016913', true],
                    ['Type', 'Individual · Perpetual', false],
                    ['Trade', 'ShubInvests', false],
                    ['Focus', 'Small & Mid Cap Equity', false],
                    ['Phone', '+91 8422990105', false],
                    ['Email', 'shuubham121@gmail.com', false],
                  ].map(([key, val, isGold]) => (
                    <div key={String(key)} className={styles.profileRow}>
                      <span className={styles.profileRowKey}>{key}</span>
                      <span className={styles.profileRowVal} style={isGold ? { fontFamily: 'DM Mono, monospace', color: 'var(--gold-light)' } : {}}>
                        {String(val)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ── ABOUT PLATFORM ── */}
        <section id="about-platform" className={`${styles.section} ${styles.bgWhite}`} aria-labelledby="platform-heading">
          <div className="content-wrapper">
            <div className={styles.aboutGrid}>
              <div className={`${styles.aboutText} reveal-left`}>
                <div className="section-label">The Platform</div>
                <h2 id="platform-heading" className="section-title">About ShubInvests</h2>
                <p>ShubInvests is a SEBI Registered Research Analyst platform focused on structured, research-driven market insights. We help investors think clearly, act with discipline, and make informed financial decisions.</p>
                <p>Instead of chasing trends, we focus on building a strong foundation through understanding, process, and patience.</p>

                <div className={styles.mvGrid} role="list" aria-label="Mission and Vision">
                  <div className={`${styles.mvCard} reveal`} role="listitem">
                    <div className={styles.mvIcon}><Target size={20} color="var(--gold)" /></div>
                    <div className={styles.mvTitle}>Our Mission</div>
                    <p className={styles.mvBody}>To simplify stock market investing for young and retail investors by providing clear, research-backed insights that build confidence, discipline, and long-term wealth. To move investors away from speculation and towards structured, knowledge-driven decision-making.</p>
                  </div>
                  <div className={`${styles.mvCard} reveal`} role="listitem" style={{ transitionDelay: '0.1s' }}>
                    <div className={styles.mvIcon}><TrendingUp size={20} color="var(--gold)" /></div>
                    <div className={styles.mvTitle}>Our Vision</div>
                    <p className={styles.mvBody}>To create a generation of informed investors who understand the market deeply, avoid common mistakes, and build sustainable wealth through patience and discipline. To become a trusted platform where clarity replaces confusion and research replaces noise.</p>
                  </div>
                </div>
              </div>

              <div className={`${styles.aboutVisual} reveal-right`} style={{ transitionDelay: '0.12s' }}>
                <div className={styles.statTower}>
                  <div className={styles.principleCallout} role="note">
                    <div className={styles.pcLabel}>Core Principle</div>
                    <p className={styles.pcText}>Clarity over noise. This platform is built for individuals who are serious about understanding the market, improving decision-making, and creating sustainable wealth over time.</p>
                  </div>
                  {[
                    { num: '∞', title: 'Perpetual SEBI Registration', sub: 'Valid since June 25, 2024 · No expiry' },
                    { num: '0', title: 'AI Tools in Research', sub: '100% human analysis — no algorithmic shortcuts' },
                    { num: '2', title: 'Focus Segments', sub: 'Small-cap & Mid-cap equity research' },
                  ].map((stat) => (
                    <div key={stat.title} className={styles.statBlock}>
                      <div className={styles.statNumBig} aria-hidden="true">{stat.num}</div>
                      <div>
                        <div className={styles.statTextTitle}>{stat.title}</div>
                        <div className={styles.statTextSub}>{stat.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PERSONAL STORY ── */}
        <section id="about-me" className={`${styles.section} ${styles.bgCream}`} aria-labelledby="me-heading">
          <div className="content-wrapper">
            <div className={styles.storyLayout}>
              <aside className={`${styles.storySidebar} reveal-left`} aria-label="Analyst identity card">
                <div className={styles.identityCard}>
                  <div className={styles.identityTop}>
                    <div className={styles.idAvatar} aria-label="Shubham Ganesh Shirkar initials">SGS</div>
                    <div className={styles.idName}>Shubham Ganesh Shirkar</div>
                    <div className={styles.idRole}>SEBI Registered Research Analyst</div>
                  </div>
                  <div className={styles.identityBody}>
                    {[
                      ['Reg. No.', 'INH000016913', true],
                      ['Type', 'Individual'],
                      ['Validity', 'Perpetual · Since Jun 25, 2024'],
                      ['Trade', 'ShubInvests'],
                      ['Phone', '+91 8422990105'],
                      ['Email', 'shuubham121@gmail.com'],
                      ['Address', 'B/306, Maruti Prakruti Dham, Opp. Gauri Hall, Manjarli, Badlapur West, Thane, MH – 421503'],
                    ].map(([key, val, isMono]) => (
                      <div key={String(key)} className={styles.idRow}>
                        <span className={styles.idKey}>{key}</span>
                        <span className={`${styles.idVal} ${isMono ? styles.mono : ''}`}>{String(val)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>

              <div className={`${styles.storyContent} reveal-right`} style={{ transitionDelay: '0.1s' }}>
                <div className="section-label">Personal Story</div>
                <h2 id="me-heading" className="section-title">About Me</h2>

                <p className={styles.storyIntro}>
                  I am Shubham Ganesh Shirkar — investor, educator, and the person behind ShubInvests.
                </p>

                <div className={styles.storyBody}>
                  <p>I am a <strong>SEBI Registered Research Analyst, investor educator, and finance professional</strong> focused on helping young and retail investors understand the stock market with clarity and confidence.</p>
                  <p>My journey into the markets did not begin with shortcuts or quick success. Like many beginners, I started with confusion — too much information, too many opinions, and no clear direction. That experience shaped my belief that most investors struggle <strong>not because the market is complex, but because they lack a structured approach.</strong></p>
                  <p>Over time, I built my foundation through formal education in finance, professional certifications, and hands-on experience in equity research and client advisory.</p>

                  <div className={styles.pullQuote} role="note">
                    <div className={styles.pqLabel}>Core Principle</div>
                    <p className={styles.pqText}>Clarity over noise. This platform is built for individuals who are serious about understanding the market, improving decision-making, and creating sustainable wealth over time.</p>
                  </div>

                  <p>My approach is built on <strong>simplicity and discipline.</strong> I focus on breaking down complex financial data into clear, practical insights that investors can actually use.</p>
                  <p>I specialise in <strong>small-cap and mid-cap research</strong>, where real opportunities exist but require patience, understanding, and deep analysis.</p>
                  <p>Alongside research, I am deeply committed to <strong>financial education.</strong> I believe that an informed investor is a confident investor.</p>
                </div>

                <div className={styles.expertiseGrid} aria-label="Areas of expertise">
                  {['Small-Cap Equity Research', 'Mid-Cap Equity Research', 'Investor Education', 'Fundamental Analysis', 'Long-Term Wealth Building', 'Structured Decision-Making'].map((skill) => (
                    <div key={skill} className={styles.expertisePill}>
                      <div className={styles.epDot} aria-hidden="true" />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SEBI REGISTRATION ── */}
        <section id="sebi-details" className={`${styles.section} ${styles.bgInk}`} aria-labelledby="sebi-heading">
          <div className="content-wrapper">
            <div className={styles.sebiInner}>
              <div>
                <div className="section-label" style={{ color: 'var(--gold-light)' }}>Regulatory</div>
                <h2 id="sebi-heading" className="section-title" style={{ color: 'var(--white)' }}>SEBI Registration Details</h2>
                <p className="section-sub" style={{ color: 'rgba(255,255,255,0.45)' }}>Full transparency on our regulatory standing, as mandated by SEBI for all registered Research Analysts.</p>

                <div className={`${styles.sebiRegCard} reveal`} role="region" aria-label="SEBI registration table">
                  <div className={styles.regHeader}>
                    <ShieldCheck size={16} color="var(--gold)" />
                    <div className={styles.regHeaderTitle}>SEBI Registered Research Analyst</div>
                  </div>
                  <div className={styles.regRows}>
                    {[
                      ['Reg. Name', 'Shubham Shirkar (Proprietor of ShubInvests)', false],
                      ['SEBI Reg. No.', 'INH000016913', true],
                      ['Type', 'Individual', false],
                      ['Validity', '● Perpetual · Since June 25, 2024', false, true],
                      ['Trade Name', 'ShubInvests', false],
                    ].map(([key, val, isMono, isGreen]) => (
                      <div key={String(key)} className={styles.regRow}>
                        <span className={styles.rrKey}>{key}</span>
                        <span className={`${styles.rrVal} ${isMono ? styles.highlight : ''}`}>
                          {isGreen ? (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(26,107,60,0.25)', color: '#4ade80', fontSize: '0.75rem', fontWeight: 600, padding: '2px 10px', borderRadius: 100 }}>
                              {String(val)}
                            </span>
                          ) : String(val)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`${styles.contactCards} reveal`} style={{ transitionDelay: '0.1s' }} aria-label="Contact and office details">
                {[
                  {
                    icon: <Building2 size={16} color="var(--gold)" />,
                    title: 'Registered Office',
                    body: (
                      <>
                        B/306, Maruti Prakruti Dham, Opp. Gauri Hall,<br />
                        Manjarli, Badlapur West,<br />
                        Thane, Maharashtra – 421503<br /><br />
                        <a href="tel:+918422990105" style={{ color: 'var(--gold-light)', textDecoration: 'none' }}>
                          <Phone size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                          +91 8422990105
                        </a><br />
                        <a href="mailto:shuubham121@gmail.com" style={{ color: 'var(--gold-light)', textDecoration: 'none' }}>
                          <Mail size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                          shuubham121@gmail.com
                        </a>
                      </>
                    ),
                  },
                  {
                    icon: <Building2 size={16} color="var(--gold)" />,
                    title: 'SEBI Office',
                    body: (
                      <>
                        SEBI Bhavan, Plot No. C4-A, 'G' Block,<br />
                        Bandra-Kurla Complex, Bandra (East),<br />
                        Mumbai – 400051<br /><br />
                        Tel: +91-22-26449000 / 40459000<br />
                        <a href="mailto:sebi@sebi.gov.in" style={{ color: 'var(--gold-light)', textDecoration: 'none' }}>sebi@sebi.gov.in</a>
                      </>
                    ),
                  },
                ].map((card) => (
                  <div key={card.title} className={styles.contactCard}>
                    <div className={styles.ccHeader}>
                      <div className={styles.ccIcon}>{card.icon}</div>
                      <div className={styles.ccTitle}>{card.title}</div>
                    </div>
                    <div className={styles.ccBody}>{card.body}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── INVESTOR SUPPORT ── */}
        <section id="investor-support" className={`${styles.section} ${styles.bgCreamMid}`} aria-labelledby="support-heading">
          <div className="content-wrapper">
            <div className={styles.supportHeader}>
              <div className="reveal">
                <div className="section-label">Investor Support</div>
                <h2 id="support-heading" className="section-title">Your Rights. Your Resources.</h2>
                <p className="section-sub">SEBI mandates that every registered analyst makes investor resources prominently accessible.</p>
              </div>
              <div className={`${styles.helplineBadge} reveal`} role="note" aria-label="SEBI investor helpline">
                <div>
                  <div className={styles.hbLabel}>SEBI Toll-Free Helpline</div>
                  <div className={styles.hbNum}>1800 22 7575</div>
                </div>
              </div>
            </div>

            <div className={`${styles.supportLinksGrid} reveal`} role="list" aria-label="Investor support links">
              {[
                { icon: <Building2 size={18} />, name: 'SEBI SCORES Login', sub: 'scores.sebi.gov.in', href: 'https://scores.sebi.gov.in/' },
                { icon: <Scale size={18} />, name: 'SMART ODR Portal', sub: 'smartodr.in', href: 'https://smartodr.in/login' },
                { icon: <FileText size={18} />, name: 'Investor Charter', sub: 'Download PDF', href: 'https://assets.zyrosite.com/MKsWrpSh4cSSBuBU/sebi-investor-charter-2-bZJXCydGqO8z4gGW.pdf' },
                { icon: <AlertCircle size={18} />, name: 'Grievance Redressal', sub: 'Methods & Escalation', href: 'https://assets.zyrosite.com/MKsWrpSh4cSSBuBU/escalation-matrix-e4hf0w8z0ypElx1o.pdf' },
                { icon: <BarChart3 size={18} />, name: 'Complaint Status', sub: 'Download PDF', href: 'https://assets.zyrosite.com/MKsWrpSh4cSSBuBU/feb-2026-w-B97ZLZc5PwBirr2w.pdf' },
                { icon: <ScrollText size={18} />, name: 'ODR Circular', sub: 'SEBI Jul 2023', href: 'https://www.sebi.gov.in/legal/circulars/jul-2023/online-resolution-of-disputes-in-the-indian-securities-market_74794.html' },
              ].map((link) => (
                <a key={link.name} href={link.href} className={styles.supportLinkCard} target="_blank" rel="noopener noreferrer" role="listitem">
                  <span className={styles.slcIcon}>{link.icon}</span>
                  <div className={styles.slcText}>
                    <div className={styles.slcName}>{link.name}</div>
                    <div className={styles.slcSub}>{link.sub}</div>
                  </div>
                  <ExternalLink size={14} className={styles.slcArrow} />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── DISCLAIMER ── */}
      <div className="disclaimer" role="complementary" aria-label="Important investment disclaimer">
        <div className="disclaimer-inner">
          <div className="disclaimer-label">Important Disclaimer</div>
          <p className="disclaimer-text">
            Investments in the securities market are subject to market risks. Read all related documents carefully before investing. Registration granted by SEBI, enlistment with RAASB/BSE, and certification from NISM do not guarantee performance or assure returns to investors. The research and information provided are for educational purposes only and should not be considered investment advice. The Research Analyst does not execute trades on behalf of clients. All investment decisions are taken at the sole discretion of the client.
          </p>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer role="contentinfo">
        <div className="footer-inner">
          <div>
            <div className="footer-brand-name">ShubInvests</div>
            <p className="footer-brand-desc">A SEBI Registered Research Analyst platform providing structured, research-driven market insights for young and retail investors.</p>
            <address style={{ fontStyle: 'normal', fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)', lineHeight: 1.65 }}>
              B/306, Maruti Prakruti Dham, Opp. Gauri Hall,<br />
              Manjarli, Badlapur West, Thane, MH – 421503<br />
              <a href="tel:+918422990105" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>+91 8422990105</a> ·
              <a href="mailto:shuubham121@gmail.com" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>shuubham121@gmail.com</a>
            </address>
          </div>
          <div>
            <div className="footer-col-title">Navigate</div>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/#investor-support">Investor Support</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Legal</div>
            <ul className="footer-links">
              <li><a href="https://shubinvests.com/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a></li>
              <li><a href="https://shubinvests.com/terms-and-conditions" target="_blank" rel="noopener">Terms & Conditions</a></li>
              <li><a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener">SEBI SCORES</a></li>
              <li><a href="https://smartodr.in/login" target="_blank" rel="noopener">SMART ODR</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ShubInvests · Shubham Ganesh Shirkar · SEBI Reg. No. INH000016913</span>
          <span>SEBI Bhavan, Plot No. C4-A, Bandra-Kurla Complex, Mumbai – 400051</span>
        </div>
      </footer>
    </>
  )
}
