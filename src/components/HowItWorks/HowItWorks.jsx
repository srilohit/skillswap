import './HowItWorks.css'

const steps = [
  ['Pick a skill', 'Search the list and choose what you want to learn.'],
  ['Offer yours', 'Tell others one thing you can teach in return.'],
  ['Start swapping', 'Post your swap on the board for this browser.'],
]

export default function HowItWorks() {
  return (
    <section className="how">
      <h2>How it works</h2>
      <ol>
        {steps.map(([title, text]) => (
          <li key={title}><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
    </section>
  )
}
