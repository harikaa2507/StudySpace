import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import Header from './components/Header'
import StudyBuddy from './components/StudyBuddy'
import useTimer from './hooks/useTimer'
import useAmbience from './hooks/useAmbience'
import Dashboard from './pages/Dashboard'
import Focus from './pages/Focus'
import Ambience from './pages/Ambience'
import Shelf from './pages/Shelf'
import Progress from './pages/Progress'
import Profile from './pages/Profile'

function App() {
  const timer = useTimer()
  const audio = useAmbience()
  const [docs, setDocs] = useState([])
  const inFocus = useLocation().pathname === '/focus'

  return (
    <div className={inFocus ? 'app wide' : 'app'}>
      {!inFocus && <Header />}
      <Routes>
        <Route path="/" element={<Dashboard timer={timer} audio={audio} />} />
        <Route path="/focus" element={<Focus timer={timer} audio={audio} docs={docs} setDocs={setDocs} />} />
        <Route path="/ambience" element={<Ambience audio={audio} />} />
        <Route path="/shelf" element={<Shelf docs={docs} setDocs={setDocs} />} />
        <Route path="/progress" element={<Progress sessions={timer.sessions} />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <StudyBuddy timer={timer} />
    </div>
  )
}

export default App