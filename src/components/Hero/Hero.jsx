import './Hero.css'

const matches = [
  { initials: 'AS', name: 'Asha', teaches: 'Guitar', wants: 'Web Development' },
  { initials: 'RK', name: 'Ravi', teaches: 'Web Development', wants: 'Guitar' },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div>
        <h1>Teach what you know. Learn what you don’t.</h1>
        <p>SkillSwap connects students who want to share skills. No fees: you help someone, and someone helps you.</p>
        <div className="actions">
          <a href="#join" className="btn">Share your skill</a>
          <a href="#skills" className="btn light">Explore skills</a>
        </div>
      </div>
      <figure className="match">
        <figcaption>Example of a skill swap</figcaption>
        {matches.map((m) => (
          <div className="person" key={m.name}>
            <span aria-hidden="true">{m.initials}</span>
            <div>
              <b>{m.name}</b>
              <small>Teaches {m.teaches}</small>
              <small>Learns {m.wants}</small>
            </div>
          </div>
        ))}
      </figure>
    </section>
  )
}
