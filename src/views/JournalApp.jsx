import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'

/* ── Mock AI reflections ── */
const REFLECTIONS = [
  "That thought has been circling for a while. Not anxiety — pattern recognition. The pattern might be off, but the signal is real.",
  "You're not catastrophizing. You're running the numbers on a scenario you don't want to be true.",
  "There's a version of this where you're right about all of it. There's also a version where none of it matters by Thursday. Both can be true.",
  "You know the difference between the problem and what you're feeling about the problem. Tonight you're collapsing them.",
  "The spiral part isn't the thought. It's the part where you decide what the thought means about you.",
  "Something underneath this is asking for your attention. It's not the thing you just wrote.",
  "Tired and activated is a specific state. It makes everything feel load-bearing when most of it isn't.",
  "That's a real thing. Not a catastrophe. A real thing.",
  "You've said some version of this before. Worth knowing that it still surfaces.",
  "The thought isn't the problem. The certainty that the thought is true — that's the thing.",
]

function getReflection(text) {
  const idx = Math.abs(
    text.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
  ) % REFLECTIONS.length
  return REFLECTIONS[idx]
}

/* ── Persistence ── */
const STORAGE_KEY = 'braindrop_entries'

function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

/* ── Timestamp formatting ── */
function formatTime(ts) {
  const d = new Date(ts)
  const hh = d.getHours().toString().padStart(2, '0')
  const mm = d.getMinutes().toString().padStart(2, '0')
  const ampm = d.getHours() < 12 ? 'am' : 'pm'
  const h = d.getHours() % 12 || 12
  return `${h.toString().padStart(2, '0')}:${mm} ${ampm}`
}

function formatGroup(ts) {
  const now = new Date()
  const d = new Date(ts)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today - 86400000)
  const entryDay = new Date(d.getFullYear(), d.getMonth(), d.getDate())

  if (entryDay.getTime() === today.getTime()) return 'tonight'
  if (entryDay.getTime() === yesterday.getTime()) return 'yesterday'
  return d.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase()
}

function formatMeta(ts, idx) {
  const t = formatTime(ts)
  const num = (idx + 1).toString().padStart(3, '0')
  const d = new Date(ts)
  const day = d.toLocaleDateString('en-US', { weekday: 'short' }).toLowerCase()
  return `${t} · drop #${num} · ${day}`
}

/* ── Styles ── */
const S = {
  app: {
    minHeight: '100vh',
    background: 'var(--ink-900)',
    color: 'var(--paper-100)',
    fontFamily: 'var(--font-sans)',
  },

  /* Top nav */
  nav: {
    position: 'sticky',
    top: 0,
    height: 56,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    background: 'rgba(15, 12, 36, 0.92)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--ink-600)',
    zIndex: 50,
  },
  navLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  navLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    cursor: 'pointer',
  },
  navLogoImg: {
    width: 24,
    height: 24,
    objectFit: 'contain',
  },
  navBrand: {
    fontSize: 15,
    fontWeight: 500,
    color: 'var(--paper-100)',
    letterSpacing: '-0.01em',
  },
  navBtn: {
    width: 34,
    height: 34,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'none',
    border: 'none',
    borderRadius: 8,
    color: 'var(--ink-200)',
    cursor: 'pointer',
    transition: 'background var(--duration-fast) var(--ease-default), color var(--duration-fast) var(--ease-default)',
  },
  navBtnActive: {
    background: 'var(--indigo)',
    color: 'var(--paper-100)',
  },

  /* Content column */
  content: {
    maxWidth: 680,
    margin: '0 auto',
    padding: '0 24px',
  },

  /* Entry row */
  entryRow: {
    padding: '18px 0',
    borderBottom: '1px solid var(--ink-600)',
    cursor: 'pointer',
    transition: 'opacity var(--duration-fast) var(--ease-default)',
  },
  entryTs: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: 'var(--ink-400)',
    marginBottom: 6,
    letterSpacing: '0.02em',
  },
  entryText: {
    fontSize: 16,
    color: 'var(--paper-200)',
    lineHeight: 1.55,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    marginBottom: 6,
  },
  entryReflPrev: {
    fontSize: 13,
    color: 'rgba(106, 215, 254, 0.65)',
    lineHeight: 1.4,
    display: '-webkit-box',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },

  /* Group label */
  groupLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: 'var(--ink-400)',
    letterSpacing: '0.04em',
    padding: '24px 0 8px',
  },

  /* Empty state */
  empty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    padding: '80px 24px',
    maxWidth: 680,
    margin: '0 auto',
    minHeight: 'calc(100vh - 56px)',
  },
  emptyLogo: {
    width: 56,
    height: 56,
    objectFit: 'contain',
    marginBottom: 28,
    opacity: 0.7,
  },
  emptyHead: {
    fontSize: 22,
    fontWeight: 500,
    color: 'var(--paper-100)',
    marginBottom: 10,
    letterSpacing: '-0.01em',
  },
  emptySub: {
    fontSize: 16,
    color: 'var(--ink-200)',
    lineHeight: 1.6,
    marginBottom: 32,
    maxWidth: 380,
  },
  emptyBtn: {
    background: 'var(--indigo)',
    color: 'var(--paper-100)',
    border: 'none',
    borderRadius: 10,
    padding: '12px 22px',
    fontSize: 15,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'filter var(--duration-fast) var(--ease-default)',
  },

  /* Compose */
  compose: {
    maxWidth: 680,
    margin: '0 auto',
    padding: '32px 24px 120px',
    minHeight: 'calc(100vh - 56px)',
    display: 'flex',
    flexDirection: 'column',
  },
  composeMeta: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--ink-400)',
    marginBottom: 24,
    letterSpacing: '0.02em',
  },
  composeTextarea: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: 'var(--paper-100)',
    fontSize: 18,
    lineHeight: 1.7,
    resize: 'none',
    width: '100%',
    caretColor: 'var(--indigo)',
    fontFamily: 'var(--font-sans)',
    fontWeight: 400,
    minHeight: 240,
  },
  composeFooter: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'rgba(15, 12, 36, 0.94)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderTop: '1px solid var(--ink-600)',
    padding: '14px 24px 28px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 40,
  },
  charCount: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--ink-400)',
  },
  submitBtn: {
    background: 'var(--indigo)',
    color: 'var(--paper-100)',
    border: 'none',
    borderRadius: 10,
    padding: '10px 22px',
    fontSize: 15,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'filter var(--duration-fast) var(--ease-default)',
  },
  submitBtnDisabled: {
    background: 'var(--ink-700)',
    color: 'var(--ink-400)',
    cursor: 'not-allowed',
  },

  /* Generating / shimmer */
  generating: {
    maxWidth: 680,
    margin: '0 auto',
    padding: '32px 24px',
    minHeight: 'calc(100vh - 56px)',
  },
  userEcho: {
    background: 'var(--ink-800)',
    border: '1px solid var(--ink-600)',
    borderRadius: 14,
    padding: '16px 18px',
    marginBottom: 20,
  },
  userEchoTs: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: 'var(--ink-400)',
    marginBottom: 8,
    letterSpacing: '0.02em',
  },
  userEchoText: {
    fontSize: 16,
    color: 'var(--paper-100)',
    lineHeight: 1.6,
  },
  shimmerLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 500,
    color: 'var(--sky)',
    letterSpacing: '0.04em',
    marginBottom: 10,
  },
  shimmerBlock: {
    borderLeft: '2px solid rgba(106, 215, 254, 0.3)',
    paddingLeft: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },

  /* Detail / reflection */
  detail: {
    maxWidth: 680,
    margin: '0 auto',
    padding: '32px 24px 80px',
  },
  detailTs: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--ink-400)',
    marginBottom: 20,
    letterSpacing: '0.02em',
  },
  detailUserText: {
    fontSize: 18,
    color: 'var(--paper-100)',
    lineHeight: 1.7,
    marginBottom: 32,
    maxWidth: '65ch',
  },
  reflLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 500,
    color: 'var(--sky)',
    letterSpacing: '0.04em',
    marginBottom: 12,
  },
  reflBlock: {
    borderLeft: '2px solid var(--sky)',
    paddingLeft: 20,
    marginBottom: 40,
  },
  reflText: {
    fontSize: 18,
    color: 'var(--sky)',
    lineHeight: 1.7,
  },
  detailActions: {
    display: 'flex',
    gap: 10,
  },
  actionBtnPrimary: {
    flex: 1,
    background: 'var(--indigo)',
    color: 'var(--paper-100)',
    border: 'none',
    borderRadius: 10,
    padding: '14px',
    fontSize: 15,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'filter var(--duration-fast) var(--ease-default)',
    fontFamily: 'var(--font-sans)',
    textAlign: 'center',
  },
  actionBtnGhost: {
    flex: 1,
    background: 'transparent',
    color: 'var(--ink-200)',
    border: '1px solid var(--ink-600)',
    borderRadius: 10,
    padding: '14px',
    fontSize: 15,
    cursor: 'pointer',
    transition: 'background var(--duration-fast) var(--ease-default)',
    fontFamily: 'var(--font-sans)',
    textAlign: 'center',
  },
}

/* ── Components ── */

function NavBar({ view, onBack, onNew, onHome }) {
  const showBack = ['compose', 'generating', 'reflection', 'detail'].includes(view)

  return (
    <nav style={S.nav}>
      <div style={S.navLeft}>
        {showBack ? (
          <button
            style={S.navBtn}
            onClick={onBack}
            onMouseEnter={e => Object.assign(e.currentTarget.style, { background: 'var(--ink-700)', color: 'var(--paper-100)' })}
            onMouseLeave={e => Object.assign(e.currentTarget.style, { background: 'none', color: 'var(--ink-200)' })}
            aria-label="Back"
          >
            <ArrowLeft size={18} strokeWidth={1.5} />
          </button>
        ) : (
          <div style={S.navLogo} onClick={onHome}>
            <img src="/braindrop-logo.png" alt="Braindrop" style={S.navLogoImg} />
            <span style={S.navBrand}>Braindrop</span>
          </div>
        )}
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        {view !== 'compose' && view !== 'generating' && view !== 'reflection' && (
          <button
            style={{ ...S.navBtn, ...( view === 'compose' ? S.navBtnActive : {}) }}
            onClick={onNew}
            onMouseEnter={e => Object.assign(e.currentTarget.style, { background: 'var(--indigo)', color: 'var(--paper-100)' })}
            onMouseLeave={e => Object.assign(e.currentTarget.style, { background: 'none', color: 'var(--ink-200)' })}
            aria-label="New drop"
          >
            <Plus size={18} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </nav>
  )
}

function EmptyView({ onNew }) {
  return (
    <div style={S.empty}>
      <img src="/braindrop-logo.png" alt="" style={S.emptyLogo} />
      <h2 style={S.emptyHead}>Nothing here yet.</h2>
      <p style={S.emptySub}>
        Whatever's circling — drop it. The AI reflects it back. No advice, no coaching.
      </p>
      <button
        style={S.emptyBtn}
        onClick={onNew}
        onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.12)'}
        onMouseLeave={e => e.currentTarget.style.filter = ''}
      >
        Start a drop
      </button>
    </div>
  )
}

function HistoryView({ entries, onSelect, onNew }) {
  const grouped = entries.reduce((acc, entry, i) => {
    const g = formatGroup(entry.timestamp)
    if (!acc[g]) acc[g] = []
    acc[g].push({ ...entry, globalIdx: i })
    return acc
  }, {})

  const groups = Object.entries(grouped)

  return (
    <div style={{ ...S.content, paddingTop: 8, paddingBottom: 80 }}>
      {groups.map(([label, items]) => (
        <div key={label}>
          <p style={S.groupLabel}>{label}</p>
          {items.map((entry) => (
            <EntryRow
              key={entry.id}
              entry={entry}
              globalIdx={entry.globalIdx}
              totalCount={entries.length}
              onClick={() => onSelect(entry)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

function EntryRow({ entry, globalIdx, totalCount, onClick }) {
  const [hover, setHover] = useState(false)
  return (
    <div
      style={{ ...S.entryRow, opacity: hover ? 0.75 : 1 }}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <p style={S.entryTs}>{formatMeta(entry.timestamp, totalCount - 1 - globalIdx)}</p>
      <p style={S.entryText}>{entry.text}</p>
      {entry.reflection && (
        <p style={S.entryReflPrev}>{entry.reflection}</p>
      )}
    </div>
  )
}

function ComposeView({ onSubmit, onCancel }) {
  const [text, setText] = useState('')
  const taRef = useRef(null)
  const MIN = 10

  useEffect(() => {
    taRef.current?.focus()
  }, [])

  const canSubmit = text.trim().length >= MIN

  function handleSubmit() {
    if (canSubmit) onSubmit(text.trim())
  }

  function handleKey(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && canSubmit) {
      handleSubmit()
    }
  }

  const now = new Date()
  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase()

  return (
    <div style={S.compose}>
      <p style={S.composeMeta}>{timeStr}</p>
      <textarea
        ref={taRef}
        style={S.composeTextarea}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKey}
        placeholder="What's actually going on…"
      />
      <div style={{ height: 80 }} />
      {/* Footer */}
      <div style={S.composeFooter}>
        <span style={S.charCount}>{text.length} chars</span>
        <button
          style={{ ...S.submitBtn, ...(canSubmit ? {} : S.submitBtnDisabled) }}
          disabled={!canSubmit}
          onClick={handleSubmit}
          onMouseEnter={e => { if (canSubmit) e.currentTarget.style.filter = 'brightness(1.12)' }}
          onMouseLeave={e => e.currentTarget.style.filter = ''}
        >
          Drop it
        </button>
      </div>
    </div>
  )
}

function GeneratingView({ entry }) {
  return (
    <div style={S.generating}>
      <div style={S.userEcho}>
        <p style={S.userEchoTs}>{formatTime(entry.timestamp)}</p>
        <p style={S.userEchoText}>{entry.text}</p>
      </div>
      <p style={S.shimmerLabel}>braindrop</p>
      <div style={S.shimmerBlock}>
        <div className="shimmer-line" style={{ width: '88%' }} />
        <div className="shimmer-line" style={{ width: '72%' }} />
        <div className="shimmer-line" style={{ width: '80%' }} />
        <div className="shimmer-line" style={{ width: '55%' }} />
      </div>
    </div>
  )
}

function DetailView({ entry, entryIdx, totalCount, isNew, onSave, onDiscard, onDelete }) {
  const [revealed, setRevealed] = useState(false)
  const isNewRef = useRef(isNew)

  useEffect(() => {
    if (isNewRef.current) {
      const t = setTimeout(() => setRevealed(true), 80)
      return () => clearTimeout(t)
    } else {
      setRevealed(true)
    }
  }, [])

  return (
    <div style={S.detail}>
      <p style={S.detailTs}>{formatMeta(entry.timestamp, totalCount - 1 - entryIdx)}</p>
      <p style={S.detailUserText}>{entry.text}</p>
      <p style={S.reflLabel}>braindrop</p>
      <div style={S.reflBlock}>
        <p className={`reflection-text${revealed ? ' revealed' : ''}`} style={S.reflText}>
          {entry.reflection}
        </p>
      </div>
      {isNew ? (
        <div style={S.detailActions}>
          <button
            style={S.actionBtnPrimary}
            onClick={onSave}
            onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.12)'}
            onMouseLeave={e => e.currentTarget.style.filter = ''}
          >
            Save drop
          </button>
          <button
            style={S.actionBtnGhost}
            onClick={onDiscard}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--ink-700)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            Discard
          </button>
        </div>
      ) : (
        <div style={S.detailActions}>
          <button
            style={{ ...S.actionBtnGhost, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
            onClick={onDelete}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--ink-700)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Trash2 size={15} strokeWidth={1.5} />
            Delete
          </button>
        </div>
      )}
    </div>
  )
}

/* ── Main app ── */
export default function JournalApp({ onBack: onBackToLanding }) {
  const [entries, setEntries] = useState(loadEntries)
  const [view, setView] = useState(() => {
    const saved = localStorage.getItem('bd_view')
    return entries.length === 0 ? 'empty' : (saved || 'history')
  })
  const [pendingEntry, setPendingEntry] = useState(null)
  const [selectedEntry, setSelectedEntry] = useState(null)
  const [selectedEntryIdx, setSelectedEntryIdx] = useState(null)

  function goHistory() {
    setView('history')
    localStorage.setItem('bd_view', 'history')
  }

  function goEmpty() {
    setView('empty')
    localStorage.setItem('bd_view', 'empty')
  }

  function goNew() {
    setView('compose')
  }

  function goBack() {
    if (view === 'compose') {
      entries.length === 0 ? goEmpty() : goHistory()
    } else if (view === 'generating') {
      entries.length === 0 ? goEmpty() : goHistory()
    } else if (view === 'reflection') {
      entries.length === 0 ? goEmpty() : goHistory()
    } else if (view === 'detail') {
      goHistory()
    } else {
      onBackToLanding()
    }
  }

  function handleSubmitDrop(text) {
    const entry = {
      id: Date.now().toString(),
      text,
      reflection: getReflection(text),
      timestamp: Date.now(),
    }
    setPendingEntry(entry)
    setView('generating')

    setTimeout(() => {
      setView('reflection')
    }, 1800)
  }

  function handleSave() {
    if (!pendingEntry) return
    const updated = [pendingEntry, ...entries]
    setEntries(updated)
    saveEntries(updated)
    setPendingEntry(null)
    goHistory()
  }

  function handleDiscard() {
    setPendingEntry(null)
    entries.length === 0 ? goEmpty() : goHistory()
  }

  function handleSelectEntry(entry) {
    const idx = entries.findIndex(e => e.id === entry.id)
    setSelectedEntry(entry)
    setSelectedEntryIdx(idx)
    setView('detail')
  }

  function handleDeleteEntry() {
    if (!selectedEntry) return
    const updated = entries.filter(e => e.id !== selectedEntry.id)
    setEntries(updated)
    saveEntries(updated)
    setSelectedEntry(null)
    setSelectedEntryIdx(null)
    updated.length === 0 ? goEmpty() : goHistory()
  }

  return (
    <div style={S.app}>
      <NavBar
        view={view}
        onBack={goBack}
        onNew={goNew}
        onHome={goHistory}
      />

      {view === 'empty' && (
        <EmptyView onNew={goNew} />
      )}

      {view === 'history' && (
        <HistoryView
          entries={entries}
          onSelect={handleSelectEntry}
          onNew={goNew}
        />
      )}

      {view === 'compose' && (
        <ComposeView
          onSubmit={handleSubmitDrop}
          onCancel={goBack}
        />
      )}

      {view === 'generating' && pendingEntry && (
        <GeneratingView entry={pendingEntry} />
      )}

      {view === 'reflection' && pendingEntry && (
        <DetailView
          entry={pendingEntry}
          entryIdx={0}
          totalCount={entries.length + 1}
          isNew={true}
          onSave={handleSave}
          onDiscard={handleDiscard}
        />
      )}

      {view === 'detail' && selectedEntry && (
        <DetailView
          entry={selectedEntry}
          entryIdx={selectedEntryIdx}
          totalCount={entries.length}
          isNew={false}
          onDelete={handleDeleteEntry}
        />
      )}
    </div>
  )
}
