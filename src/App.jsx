import { useState } from 'react'
import useAmbience from './hooks/useAmbience'
import { Routes, Route } from 'react-router'
import Header from './components/Header'
import useTimer from './hooks/useTimer'
import Dashboard from './pages/Dashboard'
import Ambience from './pages/Ambience'
import Shelf from './pages/Shelf'
import Progress from './pages/Progress'
import Profile from './pages/Profile'

function App() {
  const timer = useTimer()
  const audio = useAmbience()
  const [docs, setDocs] = useState([])

  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard timer={timer} />} />
        <Route path="/ambience" element={<Ambience audio={audio} />} />
        <Route path="/shelf" element={<Shelf docs={docs} setDocs={setDocs} />} />
        <Route path="/progress" element={<Progress sessions={timer.sessions} />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  )
}

export default App