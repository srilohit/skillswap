import './SkillCard.css'

export default function SkillCard({ skill, onPick }) {
  return (
    <article className={`card ${skill.category.toLowerCase()}`}>
      <span className="tag">{skill.category}</span>
      <h3>{skill.name}</h3>
      <p>{skill.text}</p>
      <button onClick={() => onPick(skill.name)}>I want to learn this</button>
    </article>
  )
}
