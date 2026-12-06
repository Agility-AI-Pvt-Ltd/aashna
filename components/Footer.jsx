import Link from "next/link";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <span className="brand">
              <span className="brand-mark">
                <Icon name="paw" />
              </span>
              <span className="brand-name">aashna</span>
              <span className="brand-by">by Rahul</span>
            </span>
            <p>
              Rescue, veterinary care and shelter for street and community animals
              across Delhi NCR.
            </p>
            <Link className="btn btn-accent" href="/donate">
              <Icon name="heart" />
              Donate
            </Link>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/work">Our work</Link>
            <Link href="/impact">Impact</Link>
            <Link href="/partner">Partner with us</Link>
            <Link href="/get-involved">Get involved</Link>
          </nav>
          <div className="foot-contact">
            <h3>Contact</h3>
            <address>
              Plot no. 64, Block A, Sector 70,
              <br />
              Basi Bahuddin Nagar, Noida, UP 201316
            </address>
            <a href="tel:+919053224341">+91 90532 24341</a>
            <a href="mailto:rahulmalikvs@gmail.com">rahulmalikvs@gmail.com</a>
            <a
              href="https://www.instagram.com/aashnabyrahul/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram @aashnabyrahul
            </a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>&copy; 2026 Aashna by Rahul</span>
          <span>80G registration in process</span>
        </div>
        <div className="foot-word" aria-hidden="true">
          aashna
        </div>
      </div>
    </footer>
  );
}
