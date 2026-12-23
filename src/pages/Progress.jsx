import Card from '../components/Card'

function Progress({ sessions }) {
  const goals = JSON.parse(localStorage.getItem('goals')) || []
  const done = goals.filter((g) => g.done).length

  return (
    <main className="dashboard">
      <Card title="Progress" color="butter">
        <p>Focus sessions: {sessions}</p>
        <p>Goals completed: {done} of {goals.length}</p>
      </Card>
    </main>
  )
}

export default Progress