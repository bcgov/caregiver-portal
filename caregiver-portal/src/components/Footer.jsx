const DEFAULT_LINKS = [
    { href: '/login', label: 'Home' },
    { href: '/privacy', label: 'Privacy' },
    { href: '/contactus', label: 'Contact us' },
  ];

  const DEFAULT_MORE_INFO = [
    {
      href: 'https://www2.gov.bc.ca/gov/content/family-social-supports/fostering/caringforchildrenandyouth',
      label: 'Caring for children and youth in B.C.',
    },
  ];

  const Footer = ({
    title = 'Foster & Care Provider Portal',
    links = DEFAULT_LINKS,
    moreInfoLinks = DEFAULT_MORE_INFO,
  }) => {
    return (

        <div className="footer-container">
        <div className="footer-banner">
            <div className="footer-banner-content">
                The B.C. Public Service acknowledges the territories of First Nations around B.C. and is grateful to carry out our work on these lands. We acknowledge the rights, interests, priorities, and concerns of all Indigenous Peoples - First Nations, Métis, and Inuit - respecting and acknowledging their distinct cultures, histories, rights, laws, and governments.
            </div>
        </div>
        <div className="footer-links-container">
            <div className="footer-links">

            <div className="footer-links-header">
                {title}
            </div>
            <div className="footer-links-row">
                {links.map((l) => (
                  <a key={l.href} href={l.href}>{l.label}</a>
                ))}
            </div>
            {moreInfoLinks.length > 0 && (
              <>
                <div className="footer-links-header">
                    More Information
                </div>
                <div className="footer-links-row">
                    {moreInfoLinks.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                    ))}
                </div>
              </>
            )}

        </div>
        </div>
        </div>
    );
}

export default Footer;
