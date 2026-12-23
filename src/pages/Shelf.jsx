import { useState } from 'react'
import Card from '../components/Card'

const MAX_MB = 20

function Shelf({ docs, setDocs }) {
  const [subject, setSubject] = useState('')
  const [openId, setOpenId] = useState(null)
  const [error, setError] = useState('')
  const openDoc = docs.find((d) => d.id === openId)

  function addFile(e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (file.type !== 'application/pdf') return setError('Only PDF files are supported.')
    if (file.size > MAX_MB * 1024 * 1024) return setError(`File must be under ${MAX_MB} MB.`)

    const doc = {
      id: Date.now(),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(1),
      subject: subject.trim() || 'General',
      url: URL.createObjectURL(file),
    }
    setDocs([...docs, doc])
    setOpenId(doc.id)
    setError('')
  }

  function removeDoc(doc) {
    URL.revokeObjectURL(doc.url)
    setDocs(docs.filter((d) => d.id !== doc.id))
  }

  return (
    <main className="dashboard">
      <Card title="My Shelf" color="lilac">
        <div className="buttons">
          <input className="goal-input" value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject" aria-label="Subject" />
          <label className="upload">
            + Add PDF
            <input type="file" accept="application/pdf" onChange={addFile} hidden />
          </label>
        </div>

        {error && <p role="alert">{error}</p>}
        {docs.length === 0 && <p>No documents yet</p>}

        <ul className="goals">
          {docs.map((d) => (
            <li key={d.id}>
              <span>{d.subject}: {d.name} ({d.size} MB)</span>
              <span className="buttons">
                <button onClick={() => setOpenId(d.id)}>Open</button>
                <button onClick={() => removeDoc(d)} aria-label={`Remove ${d.name}`}>✕</button>
              </span>
            </li>
          ))}
        </ul>
      </Card>

      {openDoc && (
        <iframe className="viewer" src={openDoc.url} title={openDoc.name} />
      )}
    </main>
  )
}

export default Shelf