
const LABELS = { focus: 'Focus', short: 'Short break', long: 'Long break' }

function Timer({ t, onStart }) {
  const minutes = String(Math.floor(t.secondsLeft / 60)).padStart(2, '0')
  const seconds = String(t.secondsLeft % 60).padStart(2, '0')

  return (
    <>
      <div className="buttons">
        {Object.keys(LABELS).map((key) => (
          <button
            key={key}
            className={t.mode === key ? 'active' : ''}
            onClick={() => t.changeMode(key)}
          >
            {LABELS[key]}
          </button>
        ))}
      </div>

      <p className="big">{minutes}:{seconds}</p>

      <div className="buttons">
        <button onClick={t.isRunning ? t.pause : () => {
          t.start()
          if (t.mode === 'focus') onStart?.()
        }}>
          {t.isRunning ? 'Pause' : 'Start'}
        </button>
        <button onClick={t.reset}>Reset</button>
        <button onClick={t.skip}>Skip</button>
      </div>

      <form
        className="buttons"
        onSubmit={(e) => {
          e.preventDefault()
          t.setFocusTime(Number(e.target.minutes.value))
        }}
      >
        <input
          name="minutes"
          type="number"
          min="1"
          max="180"
          required
          defaultValue={t.focusMinutes}
          aria-label="Focus minutes"
        />
        <button type="submit">Set minutes</button>
      </form>

      <p>Sessions completed: {t.sessions}</p>
    </>
  )
}

export default Timer