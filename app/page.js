import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import Art from "@/components/Art";
import Counter from "@/components/Counter";
import HomeGive from "@/components/HomeGive";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Vet-led animal rescue · Delhi NCR</p>
            <h1>
              Every street animal deserves{" "}
              <em>a vet, a meal and a safe place.</em>
            </h1>
            <p className="lede">
              Aashna by Rahul is led by veterinarian Dr. Rahul Malik. We rescue,
              treat, vaccinate and shelter animals across Delhi NCR.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-accent btn-lg" href="/donate">
                <Icon name="heart" />
                Donate now
              </Link>
              <a
                className="btn btn-outline btn-lg"
                href="https://wa.me/919053224341?text=Hi%2C%20I%20found%20an%20animal%20that%20needs%20help."
                target="_blank"
                rel="noopener noreferrer"
              >
                Report an animal in need
              </a>
            </div>
            <ul className="trust">
              <li>
                <Icon name="check" />
                Led by a qualified veterinarian
              </li>
              <li>
                <Icon name="check" />
                Dedicated shelter in Noida
              </li>
              <li>
                <Icon name="check" />
                Working since 2024
              </li>
              <li>
                <Icon name="check" />
                Open about where funds go
              </li>
            </ul>
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label="Illustration of a street dog, a cat and a bird"
          >
            <div className="hero-arch">
              <Art name="dog" className="dog" />
              <Art name="cat" className="cat" />
            </div>
            <Art name="bird" className="bird" />
            <div className="hero-tag">
              <span className="icon-tile c-b">
                <Icon name="paw" />
              </span>
              Caring since 2024
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[
            "Rescue",
            "Treat",
            "Vaccinate",
            "Sterilise",
            "Shelter",
            "Feed",
            "Foster",
            "Adopt",
            "Rescue",
            "Treat",
            "Vaccinate",
            "Sterilise",
            "Shelter",
            "Feed",
            "Foster",
            "Adopt",
          ].map((word, i) => (
            <span key={`${word}-${i}`}>{word}</span>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap nums-grid">
          <div>
            <p className="eyebrow">The last 12 months</p>
            <b className="mega">
              <Counter to={10000} />+
            </b>
            <p className="mega-label">
              animals vaccinated against preventable disease
            </p>
            <Link className="text-link" href="/impact">
              See the full impact
            </Link>
          </div>
          <div>
            <div className="nums-rest">
              <div>
                <b>
                  <Counter to={1000} />+
                </b>
                <span>rescued</span>
              </div>
              <div>
                <b>
                  <Counter to={1000} />+
                </b>
                <span>treated</span>
              </div>
              <div>
                <b>
                  <Counter to={150} />+
                </b>
                <span>sterilised</span>
              </div>
              <div>
                <b>
                  <Counter to={100} />+
                </b>
                <span>adopted</span>
              </div>
            </div>
            <p className="stats-note">
              Approximate figures for the last 12 months.
            </p>
          </div>
        </div>
      </section>

      <section className="sec band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2>
                From the first call
                <br />
                to a new home
              </h2>
            </div>
            <Link className="text-link" href="/work">
              See all our work
            </Link>
          </div>
          <ol className="svc">
            <li>
              <span className="svc-n">01</span>
              <div>
                <h3>Rescue</h3>
                <p>Reaching injured and stranded animals across Delhi NCR.</p>
              </div>
              <span className="icon-tile c-r">
                <Icon name="truck" />
              </span>
            </li>
            <li>
              <span className="svc-n">02</span>
              <div>
                <h3>Treatment</h3>
                <p>Veterinary care and medicines, led by a qualified vet.</p>
              </div>
              <span className="icon-tile c-b">
                <Icon name="steth" />
              </span>
            </li>
            <li>
              <span className="svc-n">03</span>
              <div>
                <h3>Vaccination</h3>
                <p>
                  Protection from preventable disease for animals and people.
                </p>
              </div>
              <span className="icon-tile c-a">
                <Icon name="syringe" />
              </span>
            </li>
            <li>
              <span className="svc-n">04</span>
              <div>
                <h3>Sterilisation</h3>
                <p>Humane population control for healthier streets.</p>
              </div>
              <span className="icon-tile c-p">
                <Icon name="shield" />
              </span>
            </li>
            <li>
              <span className="svc-n">05</span>
              <div>
                <h3>Shelter</h3>
                <p>A clean, safe place to heal in Sector 70, Noida.</p>
              </div>
              <span className="icon-tile c-k">
                <Icon name="home" />
              </span>
            </li>
            <li>
              <span className="svc-n">06</span>
              <div>
                <h3>Adoption</h3>
                <p>Finding loving homes for recovered animals.</p>
              </div>
              <span className="icon-tile c-r">
                <Icon name="heart" />
              </span>
            </li>
          </ol>
        </div>
      </section>

      <section className="quote-band">
        <div className="wrap">
          <p className="eyebrow">Why we do it</p>
          <blockquote>
            Compassion should not depend on whether an animal{" "}
            <span>has a home.</span>
          </blockquote>
          <cite>
            Dr. Rahul Malik
            <small>Founder and veterinarian</small>
          </cite>
        </div>
        <Art name="bird" className="bird" />
        <Art name="cat" className="cat" />
      </section>

      <section className="sec">
        <div className="wrap story">
          <figure className="polaroid">
            <Image
              width={900}
              height={1200}
              src="/hero.jpg"
              alt="Aashna team members walking down a Noida street carrying supplies for a community round"
            />
            <figcaption>Out on a community round in Noida</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Our story</p>
            <h2>It began with one commitment in 2024</h2>
            <p style={{ marginTop: "1.3rem" }}>
              Aashna by Rahul began with a commitment to help animals in need
              and give street and community animals compassionate, practical
              support.
            </p>
            <p>
              Limited funds and urgent medical cases made it hard. Consistency,
              community support and a focus on each animal&rsquo;s needs kept
              the work going.
            </p>
            <p style={{ color: "var(--ink)", fontWeight: 600 }}>
              Every life deserves care, dignity and a chance to be safe.
            </p>
            <Link className="btn btn-primary" href="/about">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      <section className="sec band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Inside the shelter</p>
              <h2>A typical day at Aashna</h2>
            </div>
            <Link className="text-link" href="/work">
              Our standard of care
            </Link>
          </div>
          <ol className="day-steps">
            <li>
              <span className="when">Morning</span>
              <h3>Breakfast first</h3>
              <p>
                The day starts by feeding our bachhas their daily breakfast.
              </p>
            </li>
            <li>
              <span className="when">Next</span>
              <h3>First treatment</h3>
              <p>
                Animals who need care get their first medical treatment of the
                day.
              </p>
            </li>
            <li>
              <span className="when">Then</span>
              <h3>A clean shelter</h3>
              <p>
                Staff clean the whole shelter, inside and out, so no bachha sits
                in a dirty or unhealthy space.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <HomeGive />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">More ways to help</p>
              <h2>Give your time, your home or your team</h2>
            </div>
          </div>
          <div className="help">
            <div className="help-card">
              <span className="help-art g">
                <Art name="bird" />
              </span>
              <h3>Volunteer</h3>
              <p>
                Help with feeding, rescue support, transport, fundraising,
                social media or awareness drives.
              </p>
              <Link className="btn btn-primary" href="/get-involved">
                Pick a role
              </Link>
            </div>
            <div className="help-card">
              <span className="help-art">
                <Art name="cat" />
              </span>
              <h3>Foster or adopt</h3>
              <p>
                Open your home to a recovering animal for a few weeks, or for
                good.
              </p>
              <a
                className="btn btn-primary"
                href="https://wa.me/919053224341?text=Hi%2C%20I%20would%20like%20to%20foster%20or%20adopt%20an%20animal%20from%20Aashna."
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on WhatsApp
              </a>
            </div>
            <div className="help-card">
              <span className="help-art g">
                <Art name="dog" />
              </span>
              <h3>Partner with us</h3>
              <p>
                For companies and foundations who want to fund a programme, give
                in kind or bring their team.
              </p>
              <Link className="btn btn-primary" href="/partner">
                See partnership options
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
