import { useState, useEffect } from 'react'
import './JoinForm.css'

const load = () => {
  try { return JSON.parse(localStorage.getItem('swaps')) || [] } catch { return [] }
}

export default function JoinForm({ wanted, setWanted }) {
  const [name, setName] = useState('')
  const [teach, setTeach] = useState('')
  const [message, setMessage] = useState('')
  const [swaps, setSwaps] = useState(load)

  useEffect(() => localStorage.setItem('swaps', JSON.stringify(swaps)), [swaps])

  const submit = (e) => {
    e.preventDefault()
    const entry = { id: Date.now(), name: name.trim(), teach: teach.trim(), learn: wanted.trim() }
    if (!entry.name || !entry.teach || !entry.learn) return setMessage('Please fill in all three fields.')
    setSwaps([entry, ...swaps])
    setMessage(`Thanks, ${entry.name}! Your swap is now on the board below.`)
    setName(''); setTeach(''); setWanted('')
  }

  return (
    <section id="join">
      <h2>Join the swap</h2>
      <form onSubmit={submit}>
        <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Skill you can teach<input required value={teach} onChange={(e) => setTeach(e.target.value)} /></label>
        <label>Skill you want to learn<input required value={wanted} onChange={(e) => setWanted(e.target.value)} /></label>
        <button className="btn">Post my swap</button>
        <p role="status">{message}</p>
      </form>
      {swaps.length > 0 && (
        <ul className="board">
          {swaps.map((s) => (
            <li key={s.id}>
              <b>{s.name}</b> teaches {s.teach} and wants to learn {s.learn}
              <button onClick={() => setSwaps(swaps.filter((x) => x.id !== s.id))}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
