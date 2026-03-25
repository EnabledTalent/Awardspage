const footerColumns = [
  {
    title: 'Recognition',
    links: ['Certification', 'Awards', 'Winners Gallery'],
  },
  {
    title: 'EnabledTalent',
    links: ['About Us', 'Our Mission and Values', 'Contact'],
  },
  {
    title: 'Connect',
    links: ['info@domain.com', 'LinkedIn', 'Twitter'],
  },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-frame">
        <div className="site-footer-intro">
          <h2 className="site-footer-title">
            Setting the Global Standard{' '}
            <br className="desktop-only" />
            for <em>Verified Inclusion.</em>
          </h2>
          <p className="site-footer-description">
            We recognize organizations, individuals, and technologies{' '}
            <br className="desktop-only" />
            that prove their commitment to workplace inclusion through{' '}
            <br className="desktop-only" />
            independent verification and measurable impact.
          </p>
        </div>

        <div className="site-footer-links">
          {footerColumns.map((column) => (
            <div key={column.title} className="site-footer-column">
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="/">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="site-footer-meta">
          <p>&copy; 2026 Enabled Talent Awards. All Rights Reserved.</p>
          <div className="site-footer-policies">
            <a href="/">Privacy Policy</a>
            <a href="/">Terms of Service</a>
            <a href="/">Accessibility Statement</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
