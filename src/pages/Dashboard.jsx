import { useNavigate } from 'react-router'
import Card from '../components/Card'
import Timer from '../components/Timer'
import GoalList from '../components/GoalList'

function Dashboard({ timer, audio }) {
  const navigate = useNavigate()

  function enterFocusRoom() {
    if (!audio.playing) audio.play('Rain')
    if (!audio.lofiOn) audio.toggleLofi()
    navigate('/focus')
  }

  return (
    <main className="dashboard study">
      <Card title="Focus Timer" color="peach">
        <Timer t={timer} onStart={enterFocusRoom} />
      </Card>
      <Card title="Today's Goals" color="mint"><GoalList /></Card>
    </main>
  )
}

export default Dashboard