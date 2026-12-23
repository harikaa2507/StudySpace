import Card from '../components/Card'

function dayKey(daysAgo) {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d.toLocaleDateString('en-CA')
}

function Progress() {
  const history = JSON.parse(localStorage.getItem('history')) || []
  const goals = JSON.parse(localStorage.getItem('goals')) || []
  const done = goals.filter((g) => g.done).length

  const minutesOn = (key) =>
    history.filter((s) => s.date === key).reduce((sum, s) => sum + s.minutes, 0)

  const week = [6, 5, 4, 3, 2, 1, 0].map((n) => ({
    key: dayKey(n),
    minutes: minutesOn(dayKey(n)),
  }))
  const most = Math.max(...week.map((d) => d.minutes), 1)

  let streak = 0
  let n = minutesOn(dayKey(0)) > 0 ? 0 : 1
  while (minutesOn(dayKey(n)) > 0) {
    streak++
    n++
  }

  return (
    <main className="dashboard">
      <Card title="Progress" color="butter">
        <p>Today: {minutesOn(dayKey(0))} minutes</p>
        <p>Total sessions: {history.length}</p>
        <p>Streak: {streak} {streak === 1 ? 'day' : 'days'}</p>
        <p>Goals completed: {done} of {goals.length}</p>

        <div className="chart">
          {week.map((d) => (
            <div key={d.key} className="day">
              <span>{d.minutes}</span>
              <div className="bar" style={{ height: `${(d.minutes / most) * 100}px` }} />
              <span>{new Date(`${d.key}T00:00`).toLocaleDateString('en-IN', { weekday: 'short' })}</span>
            </div>
          ))}
        </div>
      </Card>
    </main>
  )
}

export default Progress