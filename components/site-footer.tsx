function ArrowIcon() {
  return <span aria-hidden="true" className="arrow">→</span>;
}
export default function SiteFooter() {
  return (
    <footer className="site-footer" id="footer" aria-label="Site footer">
      <img className="footer-car-art" src="/footer-car-backdrop.webp" alt="" aria-hidden="true" />
      <div className="footer-main">
        <div className="footer-brand-panel">
          <a className="footer-brand" href="/#top" aria-label="Aevrino home"><span>A</span>evrino</a>
          <p>Your complete vehicle marketplace<br />and car service platform in the USA.</p>
          <div className="footer-socials" role="group" aria-label="Social media">
            <span className="footer-social-icon" role="img" aria-label="YouTube"><span className="footer-play">▶</span></span>
            <span className="footer-social-icon footer-facebook" role="img" aria-label="Facebook">f</span>
            <span className="footer-social-icon footer-instagram" role="img" aria-label="Instagram">◎</span>
            <span className="footer-social-icon" role="img" aria-label="X">𝕏</span>
            <span className="footer-social-icon footer-linkedin" role="img" aria-label="LinkedIn">in</span>
          </div>
        </div>
        <nav className="footer-links-column" aria-label="Buy and sell">
          <h2>Buy &amp; Sell</h2><a href="/#vehicle-search">Buy a Vehicle</a><a href="/#sell">Sell Your Vehicle</a><a href="/#vehicle-search">New Cars</a><a href="/#vehicle-search">Used Cars</a><a href="/#popular-electric-cars">Electric Vehicles</a><a href="/#popular-electric-cars">Hybrids</a>
        </nav>
        <nav className="footer-links-column" aria-label="Research">
          <h2>Research</h2><a href="/#featured-reviews">Car Reviews</a><a href="/#vehicle-search">Car Comparisons</a><a href="/#featured-reviews">News &amp; Guides</a><a href="/#upcoming-cars">Upcoming Cars</a><a href="/#best-cars-by-budget">Best Cars by Budget</a><a href="/#popular-electric-cars">Popular EV Cars</a>
        </nav>
        <nav className="footer-links-column" aria-label="Car service">
          <h2>Car Service</h2><a href="/#car-service">Book a Car Service</a><a href="/#car-service">Service Providers</a><a href="/#car-service">Maintenance Tips</a><a href="/#car-service">Service Cost Guide</a><a href="/#car-service">Car Care Guides</a>
        </nav>
        <nav className="footer-links-column" aria-label="About Aevrino">
          <h2>About Aevrino</h2><a href="/about">About Us</a><a href="/#sell">For Dealers</a><a href="/#sell">Advertise with Us</a><a href="/#top">Careers</a><a href="/contact">Contact Us</a>
        </nav>
        <div className="footer-newsletter">
          <h2>Stay Updated</h2><p>Get the latest car reviews, news,<br />deals and buying guides in your inbox.</p>
          <div className="footer-subscribe">
            <label className="sr-only" htmlFor="footer-email">Email address</label>
            <span className="footer-mail-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg></span>
            <input id="footer-email" type="email" placeholder="Enter your email address" /><button type="button">Subscribe <ArrowIcon /></button>
          </div>
        </div>
      </div>
      <div className="footer-bottom"><p>© 2026 Aevrino. All rights reserved.</p><nav aria-label="Legal links"><a href="/privacy-policy">Privacy Policy</a><a href="/#top">Terms of Service</a><a href="/privacy-policy#cookies">Cookie Policy</a><a href="/#top">Accessibility</a><a href="/sitemap">Sitemap</a></nav></div>
    </footer>
  );
}
