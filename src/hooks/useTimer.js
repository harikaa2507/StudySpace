import { useEffect, useState } from 'react'

const BREAKS = { short: 5 * 60, long: 15 * 60 }

function saveSession(minutes) {
  const history = JSON.parse(localStorage.getItem('history')) || []
  history.push({ date: new Date().toLocaleDateString('en-CA'), minutes })
  localStorage.setItem('history', JSON.stringify(history))
}

export default function useTimer() {
  const [focusMinutes, setFocusMinutes] = useState(
    () => Number(localStorage.getItem('focusMinutes')) || 25
  )
  const [mode, setMode] = useState('focus')
  const [secondsLeft, setSecondsLeft] = useState(focusMinutes * 60)
  const [endTime, setEndTime] = useState(null)
  const [sessions, setSessions] = useState(0)

  function changeMode(next) {
    setMode(next)
    setSecondsLeft(next === 'focus' ? focusMinutes * 60 : BREAKS[next])
    setEndTime(null)
  }

  function setFocusTime(minutes) {
    setFocusMinutes(minutes)
    localStorage.setItem('focusMinutes', minutes)
    if (mode === 'focus') {
      setSecondsLeft(minutes * 60)
      setEndTime(null)
    }
  }

  useEffect(() => {
    if (!endTime) return

    const id = setInterval(() => {
      const left = Math.max(0, Math.round((endTime - Date.now()) / 1000))
      setSecondsLeft(left)
      if (left > 0) return

      clearInterval(id)
      if (mode === 'focus') {
        saveSession(focusMinutes)
        setSessions(sessions + 1)
        changeMode((sessions + 1) % 4 === 0 ? 'long' : 'short')
      } else {
        changeMode('focus')
      }
    }, 250)

    return () => clearInterval(id)
  }, [endTime, mode, sessions, focusMinutes])

  return {
    mode,
    secondsLeft,
    sessions,
    focusMinutes,
    setFocusTime,
    isRunning: endTime !== null,
    changeMode,
    start: () => setEndTime(Date.now() + secondsLeft * 1000),
    pause: () => setEndTime(null),
    reset: () => changeMode(mode),
    skip: () => changeMode(mode === 'focus' ? 'short' : 'focus'),
  }
}