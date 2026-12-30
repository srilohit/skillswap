import { skills } from '../../data/skills.js'
import './Stats.css'

export default function Stats() {
    const categories = new Set(skills.map((s) => s.category)).size

    return (
        <section className="stats">
            <div><b>{skills.length}</b>skills to explore</div>
            <div><b>{categories}</b>categories</div>
            <div><b>₹0</b>cost to swap</div>
        </section>
    )
}