import Image from 'next/image'

const recognitionItems = [
  {
    id: 'employee',
    label: 'Employee-Verified Certification',
    title: (
      <>
        We don&apos;t just take your{' '}
        <br className="desktop-only" />
        word for it
      </>
    ),
    description: (
      <>
        Our certification process includes a confidential{' '}
        <br className="desktop-only" />
        employee survey to validate your claims. This{' '}
        <br className="desktop-only" />
        ensures that your policies match the lived{' '}
        <br className="desktop-only" />
        experience of your employees with disabilities.
      </>
    ),
  },
  {
    id: 'data',
    label: 'Data-Backed Awards',
    title: (
      <>
        A story is great. A{' '}
        <br className="desktop-only" />
        verified story is better
      </>
    ),
    description: (
      <>
        A compelling narrative is important, but our{' '}
        <br className="desktop-only" />
        awards require one piece of supporting data{' '}
        <br className="desktop-only" />
        to prove your impact. This is what separates{' '}
        <br className="desktop-only" />
        our winners from the rest.
      </>
    ),
  },
]

export function RecognitionSection() {
  return (
    <section className="recognition-section">
      <div className="recognition-panel">
        <div className="recognition-cube">
          <Image
            src="/assets/recognition you can trust/Cube image.png"
            alt=""
            fill
            sizes="281px"
            className="recognition-cube-image"
          />
        </div>

        <div className="recognition-header">
          <h2 className="recognition-heading">
            Recognition You Can{' '}
            <br className="mobile-only" />
            <em>Trust</em>
          </h2>
        </div>

        <div className="recognition-grid">
          {recognitionItems.map((item, index) => (
            <article
              key={item.id}
              className={`recognition-item${index === 0 ? ' recognition-item-divider' : ''}`}
            >
              <div className="recognition-check" aria-hidden="true">
                <img src="/assets/checkmark.svg" alt="check" width="22" height="22" />
              </div>

              <p className="recognition-label">{item.label}</p>
              <h3 className="recognition-title">{item.title}</h3>
              <p className="recognition-description">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
