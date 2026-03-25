import Image from 'next/image'

const pathwayCards = [
  {
    title: 'Certified Inclusive Workplace',
    heading: 'Validate Your Progress',
    description: (
      <>
        Our rigorous, form-based assessment is verified by an{' '}
        <br className="desktop-only" />
        anonymous employee survey, ensuring your certification is{' '}
        <br className="desktop-only" />
        authentic and reflects the true experience of your team.
      </>
    ),
    cta: 'Learn about Certification',
    icon: '/assets/section below hero section/symbols shield.svg',
    iconAlt: '',
  },
  {
    title: 'The Global Inclusion Awards',
    heading: 'Celebrate Your Story',
    description: (
      <>
        Our story-based awards are backed by a mandatory data-
        <br className="desktop-only" />
        verification step, making your win more meaningful and{' '}
        <br className="desktop-only" />
        credible to stakeholders.
      </>
    ),
    cta: 'Explore the Awards',
    icon: '/assets/section below hero section/trophy image.png',
    iconAlt: '',
  },
]

export function PathwaysSection() {
  return (
    <section className="pathways-section">
      <div className="pathways-grid">
        {pathwayCards.map((card) => (
          <article key={card.heading} className="pathways-card">
            <div className="pathways-icon-wrap">
              <Image src={card.icon} alt={card.iconAlt} fill sizes="100px" className="pathways-icon" />
            </div>

            <p className="pathways-eyebrow">{card.title}</p>
            <h2 className="pathways-title">{card.heading}</h2>
            <div className="pathways-description">{card.description}</div>

            <a href="/" className="pathways-action">
              <span>{card.cta}</span>
              <span className="pathways-action-icon" aria-hidden="true">
                →
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
