import { useState } from 'react'
import { Link } from 'react-router'

const SOUNDS = ['Rain', 'Brown noise', 'Ocean waves']

function Focus({ timer, audio, docs, setDocs }) {
  const [view, setView] = useState(docs.at(-1)?.id ?? 'notes')
  const [showPanel, setShowPanel] = useState(true)
  const [notes, setNotes] = useState(() => localStorage.getItem('notes') || '')
  const doc = docs.find((d) => d.id === view)
  const minutes = String(Math.floor(timer.secondsLeft / 60)).padStart(2, '0')
  const seconds = String(timer.secondsLeft % 60).padStart(2, '0')

  function changeNotes(e) {
    setNotes(e.target.value)
    localStorage.setItem('notes', e.target.value)
  }

  function addFile(e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (file.type !== 'application/pdf' || file.size > 20 * 1024 * 1024) {
      return alert('Please choose a PDF under 20 MB.')
    }
    const added = {
      id: Date.now(),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(1),
      subject: 'General',
      url: URL.createObjectURL(file),
    }
    setDocs([...docs, added])
    setView(added.id)
  }

  return (
    <main className={showPanel ? 'ide' : 'ide closed'}>
      <nav className="rail">
        <button onClick={() => setShowPanel(!showPanel)} aria-label="Toggle side panel">☰</button>
        <Link to="/" aria-label="Exit focus room">←</Link>
      </nav>

      {showPanel && (
        <aside className="side">
          <details open>
            <summary>{timer.mode === 'focus' ? 'Focus' : 'Break'}</summary>
            <p className="side-time">{minutes}:{seconds}</p>
            <div className="buttons">
              <button onClick={timer.isRunning ? timer.pause : timer.start}>
                {timer.isRunning ? 'Pause' : 'Start'}
              </button>
              <button onClick={timer.reset}>Reset</button>
            </div>
          </details>

          <details open>
            <summary>Sound</summary>
            <div className="buttons">
              <button className={audio.lofiOn ? 'active' : ''} onClick={audio.toggleLofi}>
                Lo-fi
              </button>
              {SOUNDS.map((name) => (
                <button key={name} className={audio.playing === name ? 'active' : ''}
                  onClick={() => audio.play(name)}>
                  {name}
                </button>
              ))}
              <button onClick={audio.stop}>Mute</button>
            </div>
            <label>
              Lo-fi
              <input className="volume" type="range" min="0" max="1" step="0.02"
                value={audio.lofiVolume}
                onChange={(e) => audio.changeLofiVolume(Number(e.target.value))} />
            </label>
            <br />
            <label>
              Noise
              <input className="volume" type="range" min="0" max="1" step="0.02"
                value={audio.volume}
                onChange={(e) => audio.changeVolume(Number(e.target.value))} />
            </label>
          </details>

          <details open>
            <summary>My files</summary>
            <button className={doc ? 'file' : 'file active'} onClick={() => setView('notes')}>
              My notes
            </button>
            {docs.map((d) => (
              <button key={d.id} className={view === d.id ? 'file active' : 'file'}
                onClick={() => setView(d.id)}>
                {d.name}
              </button>
            ))}
            <label className="upload">
              + Add PDF
              <input type="file" accept="application/pdf" onChange={addFile} hidden />
            </label>
          </details>
        </aside>
      )}

      <section className="editor">
        <div className="tabs">
          <button className={doc ? '' : 'active'} onClick={() => setView('notes')}>
            My notes
          </button>
          {docs.map((d) => (
            <button key={d.id} className={view === d.id ? 'active' : ''}
              onClick={() => setView(d.id)}>
              {d.name}
            </button>
          ))}
        </div>

        {doc ? (
          <iframe className="page" src={doc.url} title={doc.name} />
        ) : (
          <textarea className="page" value={notes} onChange={changeNotes}
            placeholder="Write your notes here..." aria-label="Notes" />
        )}
      </section>
    </main>
  )
}

export default Focus