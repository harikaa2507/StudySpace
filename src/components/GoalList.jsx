import { useEffect, useState } from 'react'

function loadGoals() {
  try {
    return JSON.parse(localStorage.getItem('goals')) || []
  } catch {
    return []
  }
}

function GoalList() {
  const [goals, setGoals] = useState(loadGoals)
  const [text, setText] = useState('')

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals))
  }, [goals])

  function addGoal(e) {
    e.preventDefault()
    if (!text.trim()) return
    setGoals([...goals, { id: Date.now(), title: text.trim(), done: false }])
    setText('')
  }

  function toggleGoal(id) {
    setGoals(goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g)))
  }

  function deleteGoal(id) {
    setGoals(goals.filter((g) => g.id !== id))
  }

  const completed = goals.filter((g) => g.done).length

  return (
    <>
      <form className="buttons" onSubmit={addGoal}>
        <input
          className="goal-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a goal"
          aria-label="New goal"
        />
        <button type="submit">Add</button>
      </form>

      <ul className="goals">
        {goals.map((g) => (
          <li key={g.id}>
            <label className={g.done ? 'done' : ''}>
              <input type="checkbox" checked={g.done} onChange={() => toggleGoal(g.id)} />
              {g.title}
            </label>
            <button onClick={() => deleteGoal(g.id)} aria-label={`Delete ${g.title}`}>✕</button>
          </li>
        ))}
      </ul>

      <p>{completed} of {goals.length} done</p>
    </>
  )
}

export default GoalList