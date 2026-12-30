import './FAQ.css'

const faqs = [
    ['Is SkillSwap free?', 'Yes. Students trade skills instead of paying.'],
    ['Do I need to be an expert?', 'No. You only need to know enough to help a beginner.'],
    ['Who can see my post?', 'For now, posts are saved only in your own browser.'],
]

export default function FAQ() {
    return (
        <section className="faq">
            <h2>Common questions</h2>
            {faqs.map(([question, answer]) => (
                <details key={question}>
                    <summary>{question}</summary>
                    <p>{answer}</p>
                </details>
            ))}
        </section>
    )
}