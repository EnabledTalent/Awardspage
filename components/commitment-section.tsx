import Image from 'next/image'

export function CommitmentSection() {
  return (
    <section className="commitment-section">
      <div className="commitment-shell">
        <div className="commitment-wireframe-clip" aria-hidden="true">
          <div className="commitment-wireframe">
            <Image
              src="/assets/Ready to prove your commitment/gray circle.svg"
              alt=""
              fill
              sizes="620px"
              className="commitment-wireframe-image"
            />
          </div>
        </div>

        <div className="commitment-copy">
          <h2 className="commitment-title">
            Ready to prove your{' '}
            <br className="desktop-only" />
            Commitment
          </h2>
          <p className="commitment-description">Start your journey to recognition today.</p>
          <div className="commitment-wireframe-mobile" aria-hidden="true">
            <Image
              src="/assets/Ready to prove your commitment/gray circle.svg"
              alt=""
              fill
              sizes="220px"
              className="commitment-wireframe-image"
            />
          </div>
          <a href="/" className="commitment-action">
            <span>Get Started</span>
            <span className="commitment-action-icon" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
