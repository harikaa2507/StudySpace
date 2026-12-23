import Card from '../components/Card'

const SOUNDS = ['Rain', 'Brown noise', 'Ocean waves']

function Ambience({ audio }) {
  return (
    <main className="dashboard">
      <Card title="Ambience" color="blue">
        <div className="buttons">
          <button className={audio.lofiOn ? 'active' : ''} onClick={audio.toggleLofi}>
            Lo-fi
          </button>
          {SOUNDS.map((name) => (
            <button key={name} className={audio.playing === name ? 'active' : ''}
              onClick={() => audio.play(name)}>
              {name}
            </button>
          ))}
        </div>

        <label>
          Lo-fi
          <input className="volume" type="range" min="0" max="1" step="0.02"
            value={audio.lofiVolume}
            onChange={(e) => audio.changeLofiVolume(Number(e.target.value))} />
        </label>
        <br />
        <label>
          Noise
          <input className="volume" type="range" min="0" max="1" step="0.02"
            value={audio.volume}
            onChange={(e) => audio.changeVolume(Number(e.target.value))} />
        </label>

        <div className="buttons">
          <button onClick={audio.stop} disabled={!audio.playing && !audio.lofiOn}>
            Stop
          </button>
        </div>
      </Card>
    </main>
  )
}

export default Ambience