import './Motivation.css'

const quotes = [
  { text: 'The mind is not a vessel to be filled, but a fire to be kindled.', author: 'Plutarch' },
  { text: 'An investment in knowledge pays the best interest.', author: 'Benjamin Franklin' },
  { text: 'The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.', author: 'Brian Herbert' },
]

export default function Motivation() {
  return (
    <section className="motivation section" id="motivation" aria-labelledby="motivation-heading">
      {/* Ambient bg */}
      <div className="motivation__bg" aria-hidden="true"/>

      <div className="container">
        <div className="motivation__inner">
          <div className="motivation__content">
            <div className="section-label">Why Train Daily?</div>
            <h2 id="motivation-heading" className="motivation__title">
              Small Challenges.<br/>
              <span className="text-gradient">Stronger Mind.</span>
            </h2>
            <p className="motivation__desc text-secondary">
              Cognitive abilities are like muscles — they grow stronger with consistent, focused effort. 
              Just 10 minutes of daily brain training can improve your focus, reaction speed, 
              working memory, and decision-making over time.
            </p>
            <p className="motivation__desc text-secondary">
              BrainTraining brings together proven cognitive science exercises into a single, 
              beautiful platform so you can build peak mental performance — one session at a time.
            </p>
          </div>

          {/* Features list */}
          <div className="motivation__features" role="list" aria-label="Benefits of daily training">
            {[
              {
                icon: '◎',
                title: 'Focus & Attention',
                desc: 'Sharpen your ability to concentrate on tasks and filter distractions.',
                color: 'violet',
              },
              {
                icon: '◈',
                title: 'Working Memory',
                desc: 'Build your capacity to hold and manipulate information in real time.',
                color: 'cyan',
              },
              {
                icon: '◉',
                title: 'Processing Speed',
                desc: 'React faster and think more clearly under cognitive pressure.',
                color: 'emerald',
              },
              {
                icon: '◫',
                title: 'Strategic Thinking',
                desc: 'Develop long-range planning and adaptive problem-solving skills.',
                color: 'amber',
              },
            ].map(feature => (
              <div
                key={feature.title}
                className={`motivation__feature motivation__feature--${feature.color}`}
                role="listitem"
              >
                <span className="motivation__feature-icon" aria-hidden="true">{feature.icon}</span>
                <div>
                  <div className="motivation__feature-title">{feature.title}</div>
                  <div className="motivation__feature-desc">{feature.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <blockquote className="motivation__quote">
          <p className="motivation__quote-text">"{quotes[0].text}"</p>
          <footer className="motivation__quote-author">— {quotes[0].author}</footer>
        </blockquote>
      </div>
    </section>
  )
}
