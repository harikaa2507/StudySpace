import { useRef, useState } from 'react'

function brownNoise() {
  let last = 0
  return () => {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02
    return last * 3.5
  }
}

function makeSound(ctx, name) {
  const rate = ctx.sampleRate
  const buffer = ctx.createBuffer(1, rate * 16, rate)
  const data = buffer.getChannelData(0)
  const brown = brownNoise()

  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1

    if (name === 'Rain') {
      data[i] = white * 0.1
    } else if (name === 'Ocean waves') {
      const p = ((i / rate) % 8) / 8
      const swell = p < 0.4 ? (p / 0.4) ** 2 : (1 - (p - 0.4) / 0.6) ** 2
      data[i] = brown() * (0.12 + 0.88 * swell) + white * 0.35 * swell ** 3
    } else {
      data[i] = brown()
    }
  }

  if (name === 'Rain') {
    for (let d = 0; d < 16 * 220; d++) {
      const start = Math.floor(Math.random() * data.length)
      const length = Math.floor(rate * (0.006 + Math.random() * 0.018))
      const pitch = 1200 + Math.random() * 3500
      const loudness = 0.05 + Math.random() ** 3 * 0.6

      for (let i = 0; i < length; i++) {
        const fade = Math.exp((-6 * i) / length)
        data[(start + i) % data.length] +=
          Math.sin((2 * Math.PI * pitch * i) / rate) * fade * loudness
      }
    }
  }

  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.loop = true
  return source
}

export default function useAmbience() {
  const ctxRef = useRef(null)
  const masterRef = useRef(null)
  const sourceRef = useRef(null)
  const lofiRef = useRef(null)
  const [playing, setPlaying] = useState(null)
  const [lofiOn, setLofiOn] = useState(false)
  const [volume, setVolume] = useState(0.12)
  const [lofiVolume, setLofiVolume] = useState(0.7)

  function stopSource() {
    sourceRef.current?.stop()
    sourceRef.current = null
  }

  function stop() {
    stopSource()
    setPlaying(null)
    lofiRef.current?.pause()
    setLofiOn(false)
  }

  function play(name) {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext()
      masterRef.current = ctxRef.current.createGain()
      masterRef.current.gain.value = volume
      masterRef.current.connect(ctxRef.current.destination)
    }
    const ctx = ctxRef.current
    ctx.resume()
    stopSource()

    const source = makeSound(ctx, name)
    source.connect(masterRef.current)
    source.start()
    sourceRef.current = source
    setPlaying(name)
  }

  function toggleLofi() {
    if (!lofiRef.current) {
      lofiRef.current = new Audio('/audio/lofi.mp3')
      lofiRef.current.loop = true
      lofiRef.current.volume = lofiVolume
    }
    if (lofiOn) {
      lofiRef.current.pause()
      setLofiOn(false)
    } else {
      lofiRef.current.play()
        .then(() => setLofiOn(true))
        .catch(() => alert('Could not play public/audio/lofi.mp3'))
    }
  }

  function changeVolume(value) {
    setVolume(value)
    if (masterRef.current) masterRef.current.gain.value = value
  }

  function changeLofiVolume(value) {
    setLofiVolume(value)
    if (lofiRef.current) lofiRef.current.volume = value
  }

  return {
    playing, lofiOn, volume, lofiVolume,
    play, stop, toggleLofi, changeVolume, changeLofiVolume,
  }
}