import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Info, X } from 'lucide-react'
import { useApp } from './state'
import type { Version } from './state'

// What version 2 changes on each page, so testers know where to look.
// Checked in order; the first matching route wins.
const CHANGES: [RegExp, string[]][] = [
  [/^\/$/, ['No changes on this page. Log in as Teacher to see most of them.']],
  [/^\/t\/grade\/grades/, [
    'Question tabs show confirmed, in progress or not started',
    '“Confirm high-confidence answers” button, or press A',
    'Progress and footer update as you confirm',
    'Next asks first if questions are unconfirmed',
    'Change grade says why Save is disabled',
    'Press 1–9 to switch questions, ? for shortcuts',
  ]],
  [/^\/t\/grade\/publish/, ['Checks show the real state, with Fix links', 'Publish is blocked until grades, scans and feedback are done', 'Step ticks show what is really finished']],
  [/^\/t\/grade\/feedback/, ['“Keep all remaining” button in the pupil list', 'Help and Shortcuts in the top bar']],
  [/^\/t\/grade\//, ['Help and Shortcuts in the top bar', 'Steps are clickable and ticks show real progress', 'Alt + ← / → moves between steps']],
  [/^\/t\/guardian/, ['Help and Shortcuts in the top bar', 'Steps are clickable']],
  [/^\/t\/alerts\/youssef/, ['“Mark as resolved” can be undone', 'Search in the header (Ctrl+K)']],
  [/^\/t\/alerts/, ['Change rules: try entering 10, you get an error', 'Search in the header (Ctrl+K)']],
  [/^\/t$/, ['Search shows results as you type (Ctrl+K)', 'Notification dot clears after “Mark all as read”', 'Help topics all open and are searchable (? icon)', 'Says “pupils” like every other page']],
  [/^\/t\//, ['Search shows results as you type (Ctrl+K)', 'Help topics all open and are searchable']],
  [/^\/s\/check/, ['Remove a page: you can bring it back', 'Send: the checklist says how many boxes are left', 'Help button in the top bar']],
  [/^\/s\/result/, ['Only the row you can tap looks tappable and says Practise', 'Help button in the top bar']],
  [/^\/s\/exams/, ['Every exam card opens, try Shapes quiz', 'Help button in the top bar']],
  [/^\/s\//, ['Help button in the top bar']],
  [/.*/, ['No changes on this page.']],
]

export default function VersionSwitch() {
  const { demo, set } = useApp()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const notes = CHANGES.find(([re]) => re.test(pathname))![1]

  const pick = (v: Version) => {
    set({ version: v })
    // Keep a ?v= in the link in step, so reloading doesn't switch back.
    const url = new URL(window.location.href)
    if (url.searchParams.has('v')) {
      url.searchParams.set('v', v)
      window.history.replaceState(window.history.state, '', url)
    }
  }

  return (
    <div className="vswitch" role="group" aria-label="Prototype version">
      {open && (
        <div className="vswitch-notes">
          <b>What version 2 changes on this page</b>
          <ul>{notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      )}
      <div className="vswitch-bar">
        <button aria-pressed={demo.version === 'a'} aria-label="Version 1, original" title="Version 1: original" onClick={() => pick('a')}>V1</button>
        <button aria-pressed={demo.version === 'b'} aria-label="Version 2, improved" title="Version 2: improved" onClick={() => pick('b')}>V2</button>
        <button className="vswitch-info" aria-expanded={open} aria-label="What changed on this page?" title="What changed on this page?" onClick={() => setOpen(!open)}>
          {open ? <X size={16} /> : <Info size={16} />}
        </button>
      </div>
    </div>
  )
}
