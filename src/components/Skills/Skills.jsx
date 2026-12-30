import { useState } from 'react'
import SkillCard from '../SkillCard/SkillCard.jsx'
import { skills } from '../../data/skills.js'
import './Skills.css'

const categories = ['All', ...new Set(skills.map((s) => s.category))]

export default function Skills({ onPick }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const results = skills.filter(
    (s) =>
      (category === 'All' || s.category === category) &&
      `${s.name} ${s.text}`.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <section id="skills">
      <h2>Find a skill</h2>
      <input className="search" type="search" placeholder="Search skills, e.g. design" aria-label="Search skills"
        value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="tabs">
        {categories.map((c) => (
          <button key={c} className={c === category ? 'active' : ''} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {results.map((s) => <SkillCard key={s.name} skill={s} onPick={onPick} />)}
      </div>
      {results.length === 0 && <p>No skills match. Try another word or choose “All”.</p>}
    </section>
  )
}
