import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AlertTriangle, Bell, Check, ChevronDown, ChevronLeft, ChevronRight, FileText, HelpCircle, Keyboard, LayoutGrid, LogOut, Search, Sparkles, User, X } from 'lucide-react'
import { Modal, useApp, useV2 } from '../state'

export function Brand({ role }: { role: string }) {
  return (
    <span className="brand">
      <span className="mark-p">P</span> PrimaryPath <span className="role-tag">{role}</span>
    </span>
  )
}

export function LangSeg() {
  const { demo, set } = useApp()
  return (
    <span className="seg" role="group" aria-label="Language">
      <button aria-pressed={demo.lang === 'en'} onClick={() => set({ lang: 'en' })}>EN</button>
      <button aria-pressed={demo.lang === 'de'} onClick={() => set({ lang: 'de' })}>DE</button>
    </span>
  )
}

const TEACHER_NOTES = [
  { title: 'Youssef T.’s grades are dropping', sub: 'Maths and Science, 3 exams in a row', when: '2 h', to: '/t/alerts/youssef' },
  { title: 'Lina A. made the same mistake 3 times', sub: 'Compared top numbers in Q4, Q6, Q8', when: '2 h', to: '/t/grade/gaps' },
  { title: 'All 26 Fractions quiz papers are in', sub: 'The AI has pre-graded them', when: '5 h', to: '/t/grade/scans' },
  { title: 'Mrs. A. read your message', sub: 'About Lina’s Fraction Guardian', when: 'Yesterday', to: '/t/classes/lina' },
]

export function NotesPop({ items, footer, onClose }: { items: { title: string; sub: string; when: string; to: string }[]; footer?: { label: string; to: string }; onClose: () => void }) {
  const nav = useNavigate()
  const v2 = useV2()
  const { demo, set } = useApp()
  const [localRead, setLocalRead] = useState(false)
  // Version B keeps "read" after the pop-up closes, so the red dot can go away (visibility of status).
  const read = v2 ? demo.notesRead : localRead
  const setRead = (r: boolean) => (v2 ? set({ notesRead: r }) : setLocalRead(r))
  return (
    <div className="pop">
      <div className="row sb" style={{ padding: '14px 16px' }}>
        <b>Notifications</b>
        <button className="tlink small" onClick={() => setRead(true)}>Mark all as read</button>
      </div>
      {items.map((n) => (
        <button key={n.title} className="pop-item" onClick={() => { onClose(); nav(n.to) }}>
          <span className="row sb">
            <b style={{ fontWeight: read ? 500 : 600 }}>{n.title}</b>
            <span className="sub small">{n.when}</span>
          </span>
          <span className="sub small">{n.sub}</span>
        </button>
      ))}
      {footer && <button className="pop-item tlink" style={{ justifyContent: 'center' }} onClick={() => { onClose(); nav(footer.to) }}>{footer.label}</button>}
    </div>
  )
}

export function AccountPop({ name, email, initials }: { name: string; email: string; initials: string }) {
  const nav = useNavigate()
  return (
    <div className="pop" style={{ width: 280 }}>
      <div className="row" style={{ padding: 16 }}>
        <span className="av blue">{initials}</span>
        <span><b>{name}</b><br /><span className="sub small">{email}</span></span>
      </div>
      <button className="pop-item row" onClick={() => nav('/')}><LogOut size={18} /> Log out</button>
    </div>
  )
}

function HelpPanelA({ onClose }: { onClose: () => void }) {
  const { toast } = useApp()
  const [open, setOpen] = useState('What is DOK?')
  const items = [
    ['How AI grading works', 'The AI suggests, you confirm every grade.'],
    ['What is DOK?', 'Depth of Knowledge: how deep the thinking goes.'],
    ['Writing a mark scheme', 'Give points for what the answer must show.'],
    ['Scanning pupils’ papers', 'Tips for clear photos and fixing words.'],
  ]
  return (
    <aside className="side" aria-label="Help">
      <div className="row sb"><h2 className="t2">Help</h2><button aria-label="Close" onClick={onClose}><X size={20} /></button></div>
      <input className="input" placeholder="Search help" aria-label="Search help" />
      <b className="sub small">Popular</b>
      {items.map(([title, sub]) => (
        <div key={title} className="col" style={{ borderTop: '1px solid var(--t-line)', paddingTop: 10, gap: 6 }}>
          <button style={{ textAlign: 'left' }} aria-expanded={open === title} onClick={() => setOpen(open === title ? '' : title)}>
            <b>{title}</b><br /><span className="sub small">{sub}</span>
          </button>
          {open === title && title === 'What is DOK?' && (
            <div className="col small" style={{ background: 'var(--t-bg)', borderRadius: 10, padding: 12 }}>
              <span>DOK (Depth of Knowledge) shows how deep the thinking in a question is.</span>
              <span><span className="tag dok1">DOK 1</span> <b>Recall</b>: Remember a fact or follow a rule.</span>
              <span><span className="tag dok2">DOK 2</span> <b>Skills</b>: Use a concept, compare, explain one step.</span>
              <span><span className="tag dok3">DOK 3</span> <b>Strategic thinking</b>: Reason over several steps and justify.</span>
            </div>
          )}
        </div>
      ))}
      <div className="tc col" style={{ marginTop: 'auto' }}>
        <b>Still stuck?</b>
        <span className="sub small">Our team usually answers within a school day.</span>
        <button className="tbtn" onClick={() => { onClose(); toast('Message sent to support. We reply within a school day.') }}>Contact support</button>
      </div>
    </aside>
  )
}

const HELP_TOPICS: { title: string; sub: string; body: ReactNode }[] = [
  { title: 'How AI grading works', sub: 'The AI suggests, you confirm every grade.', body: <>The AI reads each scan, groups similar answers and suggests a grade with a confidence score. Nothing reaches pupils until you confirm or change every grade and press Publish.</> },
  { title: 'What does “96% confident” mean?', sub: 'How sure the AI is about a suggestion.', body: <>Above 85% the AI is usually right, so you can confirm the whole group at once. Below 85% the group is marked <b>needs your judgement</b>: open it and decide yourself.</> },
  { title: 'Checking the scanned text', sub: 'Fix words the AI could not read.', body: <>Words read with low confidence are highlighted in orange. Compare them with the photo, type the right word if needed, then press <b>Looks right</b>. Grading uses the text you confirm.</> },
  { title: 'Changing a grade', sub: 'Override the AI with a reason.', body: <>Press <b>Change grade</b>, pick a new grade and write a reason. The reason is saved with the grade so other teachers understand it. You can undo it from <b>Your changes</b>.</> },
  { title: 'Red flags and guardians', sub: 'When a pupil repeats a mistake.', body: <>A red flag appears when a pupil makes the same mistake several times. Assign a Guardian to add short practice to their map, or dismiss the flag with a reason. Neither changes the grade.</> },
  { title: 'Publishing results', sub: 'What pupils and parents see.', body: <>Publish is only possible once every grade and feedback note is confirmed. The Publish step lists anything still missing, with a link to fix it. You can undo for 10 seconds after.</> },
  { title: 'What is DOK?', sub: 'Depth of Knowledge: how deep the thinking goes.', body: <><span>DOK (Depth of Knowledge) shows how deep the thinking in a question is.</span><br /><span className="tag dok1">DOK 1</span> <b>Recall</b>: remember a fact or follow a rule.<br /><span className="tag dok2">DOK 2</span> <b>Skills</b>: use a concept, compare, explain one step.<br /><span className="tag dok3">DOK 3</span> <b>Strategic thinking</b>: reason over several steps and justify.</> },
  { title: 'Keyboard shortcuts', sub: 'Work faster while grading.', body: <>Press <kbd>?</kbd> on any grading step to see all shortcuts. <kbd>Ctrl</kbd> + <kbd>K</kbd> jumps to search.</> },
]

// Version B: every topic opens, search filters as you type, and the panel can open on the topic for the current step.
function HelpPanelB({ onClose, topic }: { onClose: () => void; topic?: string }) {
  const { toast } = useApp()
  const [open, setOpen] = useState(topic ?? HELP_TOPICS[0].title)
  const [q, setQ] = useState('')
  const words = q.toLowerCase().trim()
  const list = HELP_TOPICS.filter((h) => !words || `${h.title} ${h.sub}`.toLowerCase().includes(words))
  return (
    <aside className="side" aria-label="Help">
      <div className="row sb"><h2 className="t2">Help</h2><button aria-label="Close" onClick={onClose}><X size={20} /></button></div>
      <label className="row input" style={{ gap: 8 }}><Search size={16} /><input style={{ border: 0, outline: 0, width: '100%' }} placeholder="Search help, e.g. confidence" aria-label="Search help" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      <b className="sub small">{words ? `${list.length} topic${list.length === 1 ? '' : 's'} found` : 'Topics'}</b>
      {list.map((h) => (
        <div key={h.title} className="col" style={{ borderTop: '1px solid var(--t-line)', paddingTop: 10, gap: 6 }}>
          <button className="row sb" style={{ textAlign: 'left', alignItems: 'flex-start' }} aria-expanded={open === h.title} onClick={() => setOpen(open === h.title ? '' : h.title)}>
            <span><b>{h.title}</b><br /><span className="sub small">{h.sub}</span></span>
            <ChevronDown size={18} style={{ flex: 'none', transform: open === h.title ? 'rotate(180deg)' : undefined }} />
          </button>
          {open === h.title && <div className="small" style={{ background: 'var(--t-bg)', borderRadius: 10, padding: 12, lineHeight: 1.6 }}>{h.body}</div>}
        </div>
      ))}
      {list.length === 0 && <p className="sub small">No topics match “{q}”. Try “grade”, “scan” or “publish”, or contact support below.</p>}
      <div className="tc col" style={{ marginTop: 'auto' }}>
        <b>Still stuck?</b>
        <span className="sub small">Our team usually answers within a school day.</span>
        <button className="tbtn" onClick={() => { onClose(); toast('Message sent to support. We reply within a school day.') }}>Contact support</button>
      </div>
    </aside>
  )
}

export function HelpPanel({ onClose, topic }: { onClose: () => void; topic?: string }) {
  return useV2() ? <HelpPanelB onClose={onClose} topic={topic} /> : <HelpPanelA onClose={onClose} />
}

type Hit = { label: string; sub: string; to: string; kind: 'Pupil' | 'Exam' | 'Page' }
const SEARCH_INDEX: Hit[] = [
  { label: 'Lina A.', sub: 'Class 4B · same mistake 3 times', to: '/t/classes/lina', kind: 'Pupil' },
  { label: 'Youssef T.', sub: 'Class 4B · grades dropping', to: '/t/alerts/youssef', kind: 'Pupil' },
  ...['Adam K.', 'Mariam S.', 'Omar H.', 'Nour E.', 'Karim B.', 'Hana M.', 'Ziad F.'].map((n) => ({ label: n, sub: 'Class 4B', to: '/t/classes', kind: 'Pupil' as const })),
  { label: 'Fractions quiz', sub: 'Maths · grading in progress', to: '/t/grade/scans', kind: 'Exam' },
  { label: 'Measuring length', sub: 'Maths · draft', to: '/t/new/choose', kind: 'Exam' },
  { label: 'Plants and seeds', sub: 'Science · published', to: '/t/insights', kind: 'Exam' },
  { label: 'Times tables check', sub: 'Maths · published', to: '/t/insights', kind: 'Exam' },
  { label: 'Shapes and angles', sub: 'Maths · published', to: '/t/insights', kind: 'Exam' },
  { label: 'Water cycle', sub: 'Science · published', to: '/t/insights', kind: 'Exam' },
  { label: 'Alerts', sub: 'Pupils who may need help', to: '/t/alerts', kind: 'Page' },
  { label: 'Insights', sub: 'Class results and guardians', to: '/t/insights', kind: 'Page' },
  { label: 'New exam', sub: 'Create an exam', to: '/t/new/choose', kind: 'Page' },
  { label: 'Classes', sub: 'Pupil roster', to: '/t/classes', kind: 'Page' },
]
const KIND_ICON = { Pupil: User, Exam: FileText, Page: LayoutGrid }

// Version B: search shows matching pupils, exams and pages while you type (recognition rather than recall).
// Ctrl+K or / focuses it from anywhere (flexibility and efficiency).
export function SearchBox() {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [at, setAt] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest('input, textarea, select, [contenteditable]')
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        input.current?.focus()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const words = q.toLowerCase().trim()
  const hits = words ? SEARCH_INDEX.filter((h) => `${h.label} ${h.sub} ${h.kind}`.toLowerCase().includes(words)).slice(0, 7) : []
  const go = (h: Hit) => { setOpen(false); setQ(''); nav(h.to) }
  return (
    <div style={{ position: 'relative' }}>
      <label className="search" style={{ width: 250 }}>
        <Search size={16} />
        <input
          ref={input} role="combobox" aria-expanded={open && !!words} aria-controls="search-hits" aria-autocomplete="list"
          placeholder="Search pupils, exams…" aria-label="Search pupils, exams and pages" value={q}
          onChange={(e) => { setQ(e.target.value); setAt(0); setOpen(true) }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setAt(Math.min(at + 1, hits.length - 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setAt(Math.max(at - 1, 0)) }
            if (e.key === 'Enter' && hits[at]) go(hits[at])
            if (e.key === 'Escape') { setOpen(false); input.current?.blur() }
          }}
        />
        <kbd className="kbd-hint">Ctrl K</kbd>
      </label>
      {open && words && (
        <div className="pop" id="search-hits" role="listbox" style={{ left: 0, right: 'auto', top: 44, width: 340 }}>
          <div className="sub small" style={{ padding: '10px 16px' }}>{hits.length ? `${hits.length} result${hits.length === 1 ? '' : 's'} · ↑ ↓ to move, Enter to open` : `No results for “${q}”. Try a pupil name such as Lina, or an exam such as Fractions.`}</div>
          {hits.map((h, i) => {
            const I = KIND_ICON[h.kind]
            return (
              <button key={h.label + h.kind} role="option" aria-selected={i === at} className="pop-item row" style={{ gap: 12, background: i === at ? 'var(--t-blue-tint)' : undefined }} onMouseDown={(e) => e.preventDefault()} onClick={() => go(h)} onMouseEnter={() => setAt(i)}>
                <span className="av" style={{ width: 30, height: 30, borderRadius: 8 }}><I size={16} /></span>
                <span style={{ flex: 1 }}><b style={{ fontWeight: 600 }}>{h.label}</b><br /><span className="sub small">{h.sub}</span></span>
                <span className="tag small">{h.kind}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function ShortcutsModal({ onClose, extra = [] }: { onClose: () => void; extra?: [string, string][] }) {
  const rows: [string, string][] = [
    ['Alt + →', 'Next step (same as the blue button)'],
    ['Alt + ←', 'Previous step'],
    ...extra,
    ['?', 'Show this list'],
    ['Esc', 'Close a pop-up'],
  ]
  return (
    <Modal label="Keyboard shortcuts" width={460} onClose={onClose}>
      <div className="col" style={{ gap: 12 }}>
        <div className="row sb"><h2 className="t2 row" style={{ fontSize: 20 }}><Keyboard size={20} /> Keyboard shortcuts</h2><button aria-label="Close" onClick={onClose}><X size={20} /></button></div>
        {rows.map(([k, d]) => (
          <div key={k} className="row sb" style={{ borderTop: '1px solid var(--t-line)', paddingTop: 10 }}><span>{d}</span><kbd className="kbd">{k}</kbd></div>
        ))}
      </div>
    </Modal>
  )
}

export function Teacher({ children }: { children: ReactNode }) {
  const { t, demo } = useApp()
  const v2 = useV2()
  const [pop, setPop] = useState<'none' | 'notes' | 'account' | 'help'>('none')
  const links = [
    { to: '/t', en: 'Home', de: 'Start', end: true },
    { to: '/t/exams', en: 'Exams', de: 'Prüfungen' },
    { to: '/t/classes', en: 'Classes', de: 'Klassen' },
    { to: '/t/insights', en: 'Insights', de: 'Einblicke' },
    { to: '/t/alerts', en: 'Alerts', de: 'Hinweise' },
  ]
  const openAlerts = 2 - demo.resolved.length
  const toggle = (p: typeof pop) => setPop(pop === p ? 'none' : p)
  return (
    <div className="tw">
      <header className="nav">
        <Link to="/t" style={{ textDecoration: 'none', color: 'inherit' }}><Brand role={t('Teacher', 'Lehrkraft')} /></Link>
        <nav className="navlinks" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}>
              {t(l.en, l.de)}
              {l.to === '/t/alerts' && openAlerts > 0 && <span className="count">{openAlerts}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="nav-right">
          {v2 ? <SearchBox /> : <label className="search"><Search size={16} /><input placeholder={t('Search', 'Suchen')} aria-label="Search" /></label>}
          <LangSeg />
          <button className="ico" aria-label={v2 && demo.notesRead ? 'Notifications, all read' : 'Notifications, 4 unread'} aria-expanded={pop === 'notes'} onClick={() => toggle('notes')}><Bell size={22} />{!(v2 && demo.notesRead) && <span className="red" />}</button>
          <button className="ico" aria-label="Help" onClick={() => toggle('help')}><HelpCircle size={22} /></button>
          <button className="row" aria-label="Account" aria-expanded={pop === 'account'} onClick={() => toggle('account')}>
            <span className="av blue">MS</span>
            <span className="account-name" style={{ fontWeight: 500 }}>Ms. Salma</span>
            <ChevronDown size={18} />
          </button>
          {pop === 'notes' && <NotesPop items={TEACHER_NOTES} footer={{ label: 'See all alerts', to: '/t/alerts' }} onClose={() => setPop('none')} />}
          {pop === 'account' && <AccountPop name="Ms. Salma" email="salma.hassan@school.edu" initials="MS" />}
        </div>
      </header>
      {pop === 'help' && <HelpPanel onClose={() => setPop('none')} />}
      {children}
    </div>
  )
}

export function Confirm({ title, body, cta, onCancel, onOk, danger }: { title: string; body: string; cta: string; onCancel: () => void; onOk: () => void; danger?: boolean }) {
  return (
    <Modal label={title} onClose={onCancel}>
      <div className="col" style={{ gap: 14 }}>
        <h2 className="t2" style={{ fontSize: 20 }}>{title}</h2>
        <p className="sub" style={{ lineHeight: 1.5 }}>{body}</p>
        <div className="row" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="tbtn" onClick={onCancel}>Cancel</button>
          <button className={`tbtn ${danger ? 'dngp' : 'pri'}`} onClick={onOk}>{cta}</button>
        </div>
      </div>
    </Modal>
  )
}

export function Wizard({ title, steps, at, saved, onExit, children, complete, onStep, help }: {
  title: string; steps: string[]; at: number; saved: string; onExit: () => void; children: ReactNode
  // Version B only: real completion per step, clickable steps, and a help/shortcuts entry point.
  complete?: boolean[]; onStep?: (i: number) => void; help?: ReactNode
}) {
  const v2 = useV2() && !!complete
  return (
    <div className="tw">
      <header className="wiz">
        <button className="row sub" onClick={onExit} style={{ gap: 8, fontWeight: 500 }}><X size={20} /> Exit</button>
        <b style={{ fontSize: 16 }}>{title}</b>
        <ol className="wiz-steps" style={{ listStyle: 'none', padding: 0 }}>
          {steps.map((s, i) => {
            const done = v2 ? complete![i] : i < at
            const todo = v2 && i < at && !complete![i]
            const cls = `wiz-step ${i === at ? 'now' : done ? 'done' : ''} ${todo ? 'todo' : ''}`
            const inner = <><span className="n">{done && i !== at ? <Check size={14} /> : todo ? <AlertTriangle size={13} /> : i + 1}</span> {s}</>
            return (
              <li key={s} className="row" style={{ gap: 10 }}>
                {i > 0 && <span className={`wiz-line ${i <= at ? 'done' : ''}`} />}
                {v2 && onStep && i !== at ? (
                  <button className={`${cls} wiz-btn`} title={todo ? `${s}: not finished yet` : `Go to ${s}`} aria-label={`Step ${i + 1}, ${s}${done ? ', done' : todo ? ', not finished' : ''}`} onClick={() => onStep(i)}>{inner}</button>
                ) : (
                  <span className={cls} aria-current={i === at ? 'step' : undefined}>{inner}</span>
                )}
              </li>
            )
          })}
        </ol>
        {help}
        <span className="sub small">{saved}</span>
      </header>
      {children}
    </div>
  )
}

export function Foot({ back, msg, next, nextDisabled, onNext, icon }: { back?: () => void; msg: ReactNode; next: string; nextDisabled?: boolean; onNext: () => void; icon?: ReactNode }) {
  return (
    <div className="foot">
      {back && <button className="tbtn ghost" data-k="back" onClick={back}><ChevronLeft size={18} /> Back</button>}
      <span className="msg" aria-live="polite">{msg}</span>
      <button className="tbtn pri" data-k="next" disabled={nextDisabled} onClick={onNext}>{icon} {next} {!icon && <ChevronRight size={18} />}</button>
    </div>
  )
}

export function AiBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="aibox">
      <b><Sparkles size={16} /> {title}</b>
      {children}
    </div>
  )
}

export function Sparkline({ values, color = 'var(--t-blue)' }: { values: number[]; color?: string }) {
  const min = 40
  const max = 100
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 110},${30 - ((v - min) / (max - min)) * 30}`).join(' ')
  return (
    <svg width="110" height="32" aria-hidden="true">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" />
    </svg>
  )
}

export function Trend({ series, labels, height = 180, avg }: { series: { name: string; color: string; values: number[]; dashed?: boolean }[]; labels: string[]; height?: number; avg?: boolean }) {
  const w = 640
  const x = (i: number) => 40 + (i / (labels.length - 1)) * (w - 90)
  const y = (v: number) => height - 30 - ((v - 40) / 60) * (height - 50)
  return (
    <svg viewBox={`0 0 ${w} ${height}`} style={{ width: '100%' }} role="img" aria-label={series.map((s) => `${s.name}: ${s.values.join(', ')}`).join('; ')}>
      {[50, 70, 90].map((g) => <line key={g} x1="30" x2={w - 30} y1={y(g)} y2={y(g)} stroke="#eef0f5" />)}
      {series.map((s) => (
        <g key={s.name}>
          <polyline points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={s.color} strokeWidth={s.dashed ? 2 : 3} strokeDasharray={s.dashed ? '7 6' : undefined} />
          {avg && !s.dashed && s.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="5" fill="#fff" stroke={s.color} strokeWidth="3" />)}
        </g>
      ))}
      {labels.map((l, i) => <text key={l} x={x(i)} y={height - 6} textAnchor="middle" fontSize="13" fill="#5b6478">{l}</text>)}
    </svg>
  )
}
