import { useState } from 'react'
import { skills } from '../../data/skills.js'
import './SkillMatch.css'

const keywords = {
    'Web Development': ['website', 'web', 'app', 'html', 'react', 'coding'],
    'Python Programming': ['python', 'coding', 'program', 'automation', 'data'],
    'Graphic Design': ['design', 'poster', 'logo', 'art', 'instagram', 'thumbnail'],
    'Video Editing': ['video', 'youtube', 'reel', 'editing', 'film'],
    'Photography': ['photo', 'camera', 'picture', 'instagram'],
    'Public Speaking': ['speak', 'speaking', 'stage', 'interview', 'presentation', 'youtube'],
    'Spoken English': ['english', 'speak', 'speaking', 'communication', 'interview'],
    'Guitar Basics': ['guitar', 'music', 'song', 'instrument'],
}

function suggest(text) {
    const words = text.toLowerCase().split(/[^a-z]+/)

    return skills
        .map((skill) => ({
            ...skill,
            score: (keywords[skill.name] || []).filter(
                (k) => words.includes(k) || words.includes(k + 's')
            ).length,
        }))
        .filter((skill) => skill.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
}

export default function SkillMatch({ onPick }) {
    const [goal, setGoal] = useState('')
    const [results, setResults] = useState(null)

    const submit = (e) => {
        e.preventDefault()
        setResults(suggest(goal))
    }

    return (
        <section className="match-box">
            <h2>Not sure what to learn?</h2>
            <form onSubmit={submit}>
                <input
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="e.g. I want to make YouTube videos"
                    aria-label="Describe your goal"
                    required
                />
                <button className="btn">Suggest skills</button>
            </form>

            <div role="status">
                {results?.length === 0 && <p>No match yet. Try words like “website”, “video” or “English”.</p>}
                {results?.map((skill) => (
                    <button key={skill.name} className="suggestion" onClick={() => onPick(skill.name)}>
                        Learn {skill.name}
                    </button>
                ))}
            </div>
        </section>
    )
}