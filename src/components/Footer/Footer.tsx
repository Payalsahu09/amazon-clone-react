export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerTop">
        <button
          className="footerBackToTop"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top
        </button>
      </div>

      <div className="container footerColumns">
        <div className="footerCol">
          <h3 className="footerTitle">Get to Know Us</h3>
          <ul className="footerList">
            <li>Careers</li>
            <li>Blog</li>
            <li>About</li>
            <li>Investor Relations</li>
          </ul>
        </div>

        <div className="footerCol">
          <h3 className="footerTitle">Connect With Us</h3>
          <ul className="footerList">
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
          </ul>
        </div>

        <div className="footerCol">
          <h3 className="footerTitle">Make Money With Us</h3>
          <ul className="footerList">
            <li>Sell on Amazon</li>
            <li>Affiliate Program</li>
            <li>Advertise Your Products</li>
            <li>Self-Publish</li>
          </ul>
        </div>

        <div className="footerCol">
          <h3 className="footerTitle">Help</h3>
          <ul className="footerList">
            <li>Your Account</li>
            <li>Shipping Rates</li>
            <li>Returns &amp; Replacements</li>
            <li>Customer Service</li>
          </ul>
        </div>
      </div>

      <div className="footerBottom">
        <div className="container footerBottomInner">
          <div className="footerBrand">
            <span className="navLogoMark">a</span>
            <span className="navLogoText">mazon</span>
            <span className="footerCloneLabel">clone</span>
          </div>
          <div className="footerNote">Built with React + Vite • Demo project</div>
        </div>
      </div>
    </footer>
  )
}


