import { useState } from 'react'
import Card from '../components/Card'

function Profile() {
  const [name, setName] = useState(() => localStorage.getItem('name') || '')

  function changeName(e) {
    setName(e.target.value)
    localStorage.setItem('name', e.target.value)
  }

  return (
    <main className="dashboard">
      <Card title="Profile" color="pink">
        <p>Hello, {name || 'friend'}!</p>
        <input className="goal-input" value={name} onChange={changeName}
          placeholder="Your name" aria-label="Your name" />
      </Card>
    </main>
  )
}

export default Profile