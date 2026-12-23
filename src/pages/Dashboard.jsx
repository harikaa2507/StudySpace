import Card from '../components/Card'
import Timer from '../components/Timer'
import GoalList from '../components/GoalList'

function Dashboard({ timer }) {
  return (
    <main className="dashboard study">
      <Card title="Focus Timer" color="peach"><Timer t={timer} /></Card>
      <Card title="Today's Goals" color="mint"><GoalList /></Card>
      <Card title="Study Buddy" color="pink"><p>You've got this!</p></Card>
    </main>
  )
}

export default Dashboard