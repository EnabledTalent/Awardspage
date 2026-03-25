import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-card">
        <div className="hero-content">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span>Enabled Talent</span> Awards
            </p>

            <h1 className="hero-title">
              The <em>Global Standard</em> for
              <br />
              Workplace Inclusion
            </h1>

            <div className="hero-people hero-people-mobile">
              <Image
                src="/assets/hero section/people.png"
                alt="Illustrated group of diverse people standing together"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 1133px"
                className="hero-people-image"
              />
            </div>

            <p className="hero-description">
              We recognize organizations, individuals, and technologies that{' '}
              <br className="desktop-only" />
              are not just talking about inclusion, but proving it. Two pathways{' '}
              <br className="desktop-only" />
              to recognition: Get Certified or Win an Award.
            </p>

            <div className="hero-actions">
              <a href="/" className="hero-primary-action">
                <span>Get Certified</span>
                <span className="hero-primary-icon" aria-hidden="true">
                  →
                </span>
              </a>

              <a href="/" className="hero-secondary-action">
                Nominate for an Award
              </a>
            </div>
          </div>

          <div className="hero-dots" aria-hidden="true">
            <Image
              src="/assets/hero section/light pink dots.png"
              alt=""
              fill
              sizes="(max-width: 900px) 220px, 524px"
              className="hero-dots-image"
            />
          </div>
        </div>

        <div className="hero-people hero-people-desktop">
          <Image
            src="/assets/hero section/people.png"
            alt="Illustrated group of diverse people standing together"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 1133px"
            className="hero-people-image"
          />
        </div>
      </div>
    </section>
  )
}
