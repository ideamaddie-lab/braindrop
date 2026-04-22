import { useState, useEffect, useRef } from 'react'
import { Plus, X } from 'lucide-react'

const S = {
  page: {
    minHeight: '100vh',
    background: 'var(--ink-900)',
    color: 'var(--paper-100)',
    fontFamily: 'var(--font-sans)',
  },

  /* ── Nav ── */
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: 56,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    background: 'rgba(15, 12, 36, 0.88)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--ink-600)',
    zIndex: 100,
  },
  navLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  navLogoImg: {
    width: 26,
    height: 26,
    objectFit: 'contain',
  },
  navBrand: {
    fontSize: 15,
    fontWeight: 500,
    color: 'var(--paper-100)',
    letterSpacing: '-0.01em',
  },
  navCta: {
    background: 'var(--indigo)',
    color: 'var(--paper-100)',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '8px 16px',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'filter var(--duration-fast) var(--ease-default)',
  },

  /* ── Section wrapper ── */
  section: {
    padding: '80px 24px',
    maxWidth: 680,
    margin: '0 auto',
  },
  eyebrow: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 400,
    color: 'var(--ink-400)',
    letterSpacing: '0.06em',
    textTransform: 'lowercase',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 500,
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    color: 'var(--paper-100)',
    marginBottom: 40,
  },

  /* ── Hero ── */
  hero: {
    paddingTop: 160,
    paddingBottom: 80,
    paddingLeft: 24,
    paddingRight: 24,
    maxWidth: 680,
    margin: '0 auto',
    textAlign: 'left',
  },
  heroLogo: {
    width: 72,
    height: 72,
    objectFit: 'contain',
    marginBottom: 32,
    display: 'block',
  },
  heroHeadline: {
    fontSize: 'clamp(36px, 6vw, 56px)',
    fontWeight: 500,
    lineHeight: 1.08,
    letterSpacing: '-0.02em',
    color: 'var(--paper-100)',
    marginBottom: 20,
    maxWidth: 560,
  },
  heroSub: {
    fontSize: 18,
    fontWeight: 400,
    lineHeight: 1.6,
    color: 'var(--ink-200)',
    maxWidth: 440,
    marginBottom: 40,
  },
  heroCtas: {
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
  },
  heroPrimary: {
    background: 'var(--indigo)',
    color: 'var(--paper-100)',
    border: 'none',
    borderRadius: 11,
    padding: '15px 28px',
    fontSize: 15,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'filter var(--duration-fast) var(--ease-default)',
    letterSpacing: '-0.01em',
  },
  heroGhost: {
    background: 'transparent',
    color: 'var(--paper-200)',
    border: '1px solid var(--ink-600)',
    borderRadius: 11,
    padding: '15px 28px',
    fontSize: 15,
    fontWeight: 400,
    cursor: 'pointer',
    transition: 'background var(--duration-fast) var(--ease-default), color var(--duration-fast) var(--ease-default)',
    letterSpacing: '-0.01em',
  },

  /* ── Steps ── */
  stepItem: {
    display: 'flex',
    gap: 24,
    padding: '28px 0',
    borderTop: '1px solid var(--ink-600)',
  },
  stepNum: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--ink-400)',
    paddingTop: 3,
    flexShrink: 0,
    width: 28,
  },
  stepBody: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 500,
    color: 'var(--paper-100)',
    marginBottom: 6,
    letterSpacing: '-0.01em',
  },
  stepDesc: {
    fontSize: 15,
    color: 'var(--ink-200)',
    lineHeight: 1.65,
    marginBottom: 16,
  },

  /* ── UI moment demo ── */
  uiMoment: {
    background: 'var(--ink-800)',
    border: '1px solid var(--ink-600)',
    borderRadius: 12,
    padding: '14px 16px',
    marginTop: 4,
  },
  uiMomentText: {
    fontSize: 14,
    color: 'var(--paper-200)',
    lineHeight: 1.5,
    marginBottom: 12,
  },
  uiMomentRefl: {
    borderLeft: '2px solid var(--sky)',
    paddingLeft: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  uiMomentLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    color: 'var(--sky)',
    letterSpacing: '0.04em',
  },
  uiMomentReflText: {
    fontSize: 14,
    color: 'var(--sky)',
    lineHeight: 1.5,
  },

  /* ── Voice samples ── */
  voiceSample: {
    padding: '28px 0',
    borderTop: '1px solid var(--ink-600)',
  },
  voiceUser: {
    fontSize: 17,
    fontStyle: 'italic',
    color: 'var(--paper-200)',
    lineHeight: 1.65,
    marginBottom: 16,
  },
  voiceReflBar: {
    display: 'flex',
    gap: 16,
    alignItems: 'flex-start',
  },
  voiceBar: {
    width: 2,
    borderRadius: 1,
    background: 'var(--sky)',
    flexShrink: 0,
    alignSelf: 'stretch',
    minHeight: 20,
  },
  voiceReflText: {
    fontSize: 17,
    color: 'var(--sky)',
    lineHeight: 1.65,
  },

  /* ── FAQ ── */
  faqItem: {
    borderTop: '1px solid var(--ink-600)',
  },
  faqBtn: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
    padding: '20px 0',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    color: 'var(--paper-100)',
    fontSize: 16,
    fontWeight: 500,
    fontFamily: 'var(--font-sans)',
    letterSpacing: '-0.01em',
  },
  faqIcon: {
    color: 'var(--ink-400)',
    flexShrink: 0,
    fontSize: 18,
    lineHeight: 1,
    fontWeight: 300,
  },
  faqAnswer: {
    fontSize: 15,
    color: 'var(--ink-200)',
    lineHeight: 1.65,
  },

  /* ── Footer ── */
  footer: {
    borderTop: '1px solid var(--ink-600)',
    padding: '40px 24px',
    maxWidth: 680,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 16,
  },
  footerLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  footerLogoImg: {
    width: 22,
    height: 22,
    objectFit: 'contain',
  },
  footerBrand: {
    fontSize: 14,
    fontWeight: 500,
    color: 'var(--ink-200)',
  },
  footerLinks: {
    display: 'flex',
    gap: 24,
  },
  footerLink: {
    fontSize: 13,
    color: 'var(--ink-400)',
    textDecoration: 'none',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    fontFamily: 'var(--font-sans)',
    transition: 'color var(--duration-fast) var(--ease-default)',
  },
}

const STEPS = [
  {
    num: '01',
    title: 'Drop the thought',
    desc: "Whatever's spiraling. Don't edit it — just get it out.",
    userText: "i keep replaying that conversation and i don't know if i said the wrong thing or if i'm just overthinking it but it feels like something shifted",
    reflText: "You already know the difference between a real shift and a projection. You're not sure which this is yet.",
  },
  {
    num: '02',
    title: 'The AI reflects it back',
    desc: 'Not advice. Not therapy. A clearer version of the thing you said.',
    userText: "why do i always feel like i'm one mistake away from people realizing i'm not actually that good at my job",
    reflText: "That fear has been around longer than this job. It's probably not about the job.",
  },
  {
    num: '03',
    title: 'See it differently',
    desc: "Sometimes that's enough. Sometimes it unlocks the next thought.",
    userText: "i just needed to say it out loud without anyone trying to fix it",
    reflText: "Yeah. Some things don't need fixing — just witnessing.",
  },
]

const VOICE_SAMPLES = [
  {
    user: "“I’ve been staring at this thing for two hours and I genuinely cannot tell if I’m terrible at my job or if the problem is actually hard.”",
    refl: "Both can be true. The problem is hard. You’re also tired. Neither of those is a verdict.",
  },
  {
    user: "“I said I was fine three times today and I wasn’t fine once. I don’t even know why I keep doing that.”",
    refl: "Saying fine is a reflex, not a lie. The gap between the reflex and the truth — that’s the thing worth looking at.",
  },
  {
    user: "“It’s 2am and I should be asleep but my brain won’t let me leave this thought alone. It’s not even a big thought. That makes it worse somehow.”",
    refl: "Small thoughts at 2am borrow size from the quiet. It’s not the thought that’s the problem.",
  },
]

const FAQS = [
  {
    q: 'Is this therapy?',
    a: 'No. Braindrop isn\'t therapy and doesn\'t replace it. It\'s a tool for getting your thoughts out of your head and looking at them more clearly. If you\'re in crisis, please reach out to a professional.',
  },
  {
    q: 'Who sees my drops?',
    a: 'Nobody. Your entries are encrypted and private. We don\'t train on your data, sell it, or share it. Your spirals are yours.',
  },
  {
    q: 'Why does the AI sound like that?',
    a: 'We tuned it specifically to avoid therapy-speak, toxic positivity, and advice. It mirrors — it doesn\'t solve. If it ever sounds off-brand, tell us.',
  },
  {
    q: 'How much does it cost?',
    a: 'Flat monthly rate. No tiers, no usage limits, no "pro" features locked behind a paywall. Pricing TBD — join the waitlist to get the launch rate.',
  },
  {
    q: 'Is there a mobile app?',
    a: 'iOS is the primary experience. Android is coming. The web app works on mobile browsers in the meantime.',
  },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={S.faqItem}>
      <button style={S.faqBtn} onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <span style={{ ...S.faqIcon, transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 350ms cubic-bezier(0.4,0,0.2,1)' }}>+</span>
      </button>
      <div className={`faq-answer${open ? ' open' : ''}`}>
        <p style={S.faqAnswer}>{a}</p>
      </div>
    </div>
  )
}

function ShimmerDemo({ userText, reflText }) {
  const [phase, setPhase] = useState('shimmer')

  useEffect(() => {
    let t
    function cycle() {
      setPhase('shimmer')
      t = setTimeout(() => {
        setPhase('revealed')
        t = setTimeout(cycle, 4000)
      }, 2200)
    }
    cycle()
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={S.uiMoment}>
      <p style={S.uiMomentText}>{userText}</p>
      <div style={S.uiMomentRefl}>
        <span style={S.uiMomentLabel}>braindrop</span>
        {phase === 'shimmer' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="shimmer-line" style={{ width: '88%' }} />
            <div className="shimmer-line" style={{ width: '72%' }} />
            <div className="shimmer-line" style={{ width: '55%' }} />
          </div>
        ) : (
          <p style={{ ...S.uiMomentReflText }} className="reflection-text revealed">
            {reflText}
          </p>
        )}
      </div>
    </div>
  )
}

export default function Landing({ onLaunch }) {
  const [ghostHover, setGhostHover] = useState(false)

  return (
    <div style={S.page}>
      {/* Nav */}
      <nav style={S.nav}>
        <div style={S.navLogo}>
          <img src="/braindrop-logo.png" alt="Braindrop" style={S.navLogoImg} />
          <span style={S.navBrand}>Braindrop</span>
        </div>
        <button
          style={S.navCta}
          onClick={onLaunch}
          onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.12)'}
          onMouseLeave={e => e.currentTarget.style.filter = ''}
        >
          Start a drop
        </button>
      </nav>

      {/* Hero */}
      <div style={S.hero} className="hero-content">
        <img src="/braindrop-logo.png" alt="" style={S.heroLogo} />
        <p style={{ ...S.eyebrow, marginBottom: 16 }}>ai journaling · dark-first</p>
        <h1 style={S.heroHeadline}>Dump the spiral.<br />Get it back clearer.</h1>
        <p style={S.heroSub}>
          You're not looking for advice. You just need to say the thing.
          Braindrop reflects it back — calmer, cleaner, without the noise.
        </p>
        <div style={S.heroCtas}>
          <button
            style={S.heroPrimary}
            onClick={onLaunch}
            onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.12)'}
            onMouseLeave={e => e.currentTarget.style.filter = ''}
          >
            Start a drop
          </button>
          <button
            style={{ ...S.heroGhost, background: ghostHover ? 'var(--ink-700)' : 'transparent', color: ghostHover ? 'var(--paper-100)' : 'var(--paper-200)' }}
            onMouseEnter={() => setGhostHover(true)}
            onMouseLeave={() => setGhostHover(false)}
          >
            Join the waitlist
          </button>
        </div>
      </div>

      {/* How it works */}
      <section style={S.section}>
        <p style={S.eyebrow}>how it works</p>
        <h2 style={S.sectionTitle}>Three steps. No friction.</h2>
        <div>
          {STEPS.map((step, i) => (
            <div key={i} style={S.stepItem}>
              <span style={S.stepNum}>{step.num}</span>
              <div style={S.stepBody}>
                <p style={S.stepTitle}>{step.title}</p>
                <p style={S.stepDesc}>{step.desc}</p>
                <ShimmerDemo userText={step.userText} reflText={step.reflText} />
              </div>
            </div>
          ))}
          {/* bottom border */}
          <div style={{ borderTop: '1px solid var(--ink-600)' }} />
        </div>
      </section>

      {/* Voice samples */}
      <section style={{ ...S.section, paddingTop: 0 }}>
        <p style={S.eyebrow}>voice samples</p>
        <h2 style={S.sectionTitle}>What a reflection sounds like.</h2>
        <div>
          {VOICE_SAMPLES.map((s, i) => (
            <div key={i} style={S.voiceSample}>
              <p style={S.voiceUser}>{s.user}</p>
              <div style={S.voiceReflBar}>
                <div style={S.voiceBar} />
                <p style={S.voiceReflText}>{s.refl}</p>
              </div>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--ink-600)' }} />
        </div>
      </section>

      {/* FAQ */}
      <section style={{ ...S.section, paddingTop: 0 }}>
        <p style={S.eyebrow}>faq</p>
        <h2 style={S.sectionTitle}>Questions.</h2>
        <div>
          {FAQS.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}
          <div style={{ borderTop: '1px solid var(--ink-600)' }} />
        </div>
      </section>

      {/* Footer */}
      <footer style={S.footer}>
        <div style={S.footerLogo}>
          <img src="/braindrop-logo.png" alt="" style={S.footerLogoImg} />
          <span style={S.footerBrand}>Braindrop</span>
        </div>
        <div style={S.footerLinks}>
          <button style={S.footerLink} onMouseEnter={e => e.currentTarget.style.color = 'var(--paper-200)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-400)'}>Privacy</button>
          <button style={S.footerLink} onMouseEnter={e => e.currentTarget.style.color = 'var(--paper-200)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-400)'}>Terms</button>
          <button style={S.footerLink} onMouseEnter={e => e.currentTarget.style.color = 'var(--paper-200)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-400)'}>Contact</button>
        </div>
      </footer>
    </div>
  )
}
