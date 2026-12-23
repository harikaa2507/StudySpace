import { useEffect, useState } from 'react'

const BUDDIES = {
  Bestie: {
    theme: 'bestie',
    idle: ['Hey you! Ready when you are.', 'One small session? You can do it!'],
    focusing: ["I'm right here with you.", 'Look at you go! So proud.'],
    breakReady: ['You earned a break!', 'Stretch and sip some water.'],
    onBreak: ['Relax, you deserve it.', 'Rest those eyes for a bit.'],
  },
  'Accountability Partner': {
    theme: 'partner',
    idle: ['No more delaying. Press start.', 'Pick one goal and begin.'],
    focusing: ['Phone away. Stay on task.', 'No tab hopping. Keep going.'],
    breakReady: ['Break time. Keep it short.', 'Start your break, then come back.'],
    onBreak: ['Enjoy it, but watch the clock.', 'Back to work when it ends.'],
  },
  'Little Companion': {
    theme: 'companion',
    idle: ['*blinks* Study time?', '*wags tail* Press start!'],
    focusing: ['*sits quietly beside you*', '*tiny cheer*'],
    breakReady: ['*happy dance* Break!', '*brings you a snack*'],
    onBreak: ['*curls up for a nap*', '*stretches*'],
  },
}

function Avatar({ theme, state }) {
  const ink = '#1c1433'
  const line = { stroke: ink, strokeWidth: 3.5, fill: 'none', strokeLinecap: 'round' }

  return (
    <svg viewBox="0 0 100 100" className="avatar" aria-hidden="true">
      {theme === 'bestie' && (
        <>
          <circle cx="50" cy="55" r="40" fill="#f7a8bf" />
          <path d="M50 18 L30 6 L32 30 Z M50 18 L70 6 L68 30 Z" fill="#c2366f" />
          <circle cx="50" cy="18" r="6" fill="#c2366f" />
        </>
      )}
      {theme === 'partner' && (
        <>
          <rect x="12" y="14" width="76" height="76" rx="24" fill="#9db0ee" />
          <circle cx="36" cy="50" r="11" {...line} />
          <circle cx="64" cy="50" r="11" {...line} />
          <path d="M47 50 H53" {...line} />
        </>
      )}
      {theme === 'companion' && (
        <>
          <path d="M16 46 L18 8 L46 24 Z M84 46 L82 8 L54 24 Z" fill="#e9a455" />
          <circle cx="50" cy="56" r="38" fill="#f5c27a" />
          <path d="M6 60 H24 M8 70 L24 66 M94 60 H76 M92 70 L76 66" {...line} strokeWidth="2" />
        </>
      )}

      {state === 'onBreak' ? (
        <path d="M31 50 q5 6 10 0 M59 50 q5 6 10 0" {...line} />
      ) : (
        <>
          <circle cx="36" cy="50" r="4.5" fill={ink} />
          <circle cx="64" cy="50" r="4.5" fill={ink} />
        </>
      )}

      {state === 'focusing' && <path d="M42 72 H58" {...line} />}
      {state === 'breakReady' && <path d="M38 68 Q50 90 62 68 Z" fill={ink} />}
      {(state === 'idle' || state === 'onBreak') && <path d="M40 70 q10 9 20 0" {...line} />}
    </svg>
  )
}

function StudyBuddy({ timer }) {
  const [buddy, setBuddy] = useState(() => {
    const saved = localStorage.getItem('buddy')
    return BUDDIES[saved] ? saved : 'Bestie'
  })
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)

  let state = 'idle'
  if (timer.mode === 'focus') {
    if (timer.isRunning) state = 'focusing'
  } else {
    state = timer.isRunning ? 'onBreak' : 'breakReady'
  }

  const { theme } = BUDDIES[buddy]
  const messages = BUDDIES[buddy][state]

  useEffect(() => {
    document.body.dataset.buddy = theme
  }, [theme])

  function chooseBuddy(name) {
    setBuddy(name)
    localStorage.setItem('buddy', name)
  }

  return (
    <div className="buddy-float">
      {open && (
        <aside className="buddy-card">
          <p className="bubble" onClick={() => setIndex(index + 1)}>
            {messages[index % messages.length]}
          </p>
          <div className="buttons">
            {Object.keys(BUDDIES).map((name) => (
              <button key={name} className={buddy === name ? 'active' : ''}
                onClick={() => chooseBuddy(name)}>
                {name}
              </button>
            ))}
          </div>
        </aside>
      )}
      <button className="buddy-icon" onClick={() => setOpen(!open)}
        aria-label="Study buddy" aria-expanded={open}>
        <Avatar theme={theme} state={state} />
      </button>
    </div>
  )
}

export default StudyBuddy