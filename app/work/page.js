import Icon from "@/components/Icon";
import Art from "@/components/Art";

export const metadata = {
  title: "Our work | Aashna by Rahul",
  description:
    "From the first rescue call to a new home, we stay with each animal through every step of care.",
};

export default function WorkPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Art name="cat" className="ph-art cat" />
          <p className="eyebrow">What we do</p>
          <h1>Our work</h1>
          <p className="lede">
            From the first rescue call to a new home, we stay with each animal
            through every step of care.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap">
          <h2 className="group-label">Rescue and care</h2>
          <div className="cards">
            <div className="card">
              <span className="icon-tile c-r">
                <Icon name="truck" />
              </span>
              <h3>Rescue</h3>
              <p>
                Reaching injured, sick and stranded animals and bringing them to
                safety.
              </p>
            </div>
            <div className="card">
              <span className="icon-tile c-b">
                <Icon name="steth" />
              </span>
              <h3>Medical treatment</h3>
              <p>Veterinary care, medicines and recovery support.</p>
            </div>
            <div className="card">
              <span className="icon-tile c-r">
                <Icon name="home" />
              </span>
              <h3>Shelter</h3>
              <p>A clean, safe place for animals who are not ready to go back.</p>
            </div>
          </div>

          <h2 className="group-label">Everyday and prevention</h2>
          <div className="cards">
            <div className="card">
              <span className="icon-tile c-k">
                <Icon name="food" />
              </span>
              <h3>Feeding</h3>
              <p>Regular meals for animals at the shelter and in the community.</p>
            </div>
            <div className="card">
              <span className="icon-tile c-a">
                <Icon name="syringe" />
              </span>
              <h3>Vaccination</h3>
              <p>Protecting animals, and the people around them, from disease.</p>
            </div>
            <div className="card">
              <span className="icon-tile c-p">
                <Icon name="shield" />
              </span>
              <h3>Sterilisation</h3>
              <p>Humane population control that keeps street animals healthier.</p>
            </div>
          </div>

          <h2 className="group-label">Homes and community</h2>
          <div className="cards">
            <div className="card">
              <span className="icon-tile c-b">
                <Icon name="heart" />
              </span>
              <h3>Adoption and fostering</h3>
              <p>
                Loving homes and temporary foster families for recovered animals.
              </p>
            </div>
            <div className="card">
              <span className="icon-tile c-k">
                <Icon name="mega" />
              </span>
              <h3>Community awareness</h3>
              <p>Helping neighbourhoods care for their animals responsibly.</p>
            </div>
            <div className="card">
              <span className="icon-tile c-p">
                <Icon name="users" />
              </span>
              <h3>Vet coordination</h3>
              <p>Working with other veterinary professionals on complex cases.</p>
            </div>
          </div>

          <div className="reach">
            <div className="card">
              <span className="icon-tile c-r">
                <Icon name="pin" />
              </span>
              <div>
                <h3>Where we work</h3>
                <p style={{ margin: 0 }}>All over Delhi NCR</p>
              </div>
            </div>
            <div className="card">
              <span className="icon-tile c-b">
                <Icon name="paw" />
              </span>
              <div>
                <h3>Who we help</h3>
                <p style={{ margin: 0 }}>
                  Dogs, cats, birds and other animals, including large animals
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="sec band"
        style={{ marginBottom: "clamp(3rem,7vw,5rem)" }}
      >
        <div className="wrap">
          <p className="eyebrow">Inside the shelter</p>
          <h2 style={{ marginBottom: "1.8rem" }}>A typical day at Aashna</h2>
          <ol className="day-steps">
            <li>
              <span className="when">Morning</span>
              <h3>Breakfast first</h3>
              <p>The day starts by feeding our bachhas their daily breakfast.</p>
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

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Our standard of care</h2>
              <p className="lede">
                We measure our care against the Five Freedoms, the animal welfare
                principles used by the World Organisation for Animal Health.
              </p>
            </div>
          </div>
          <div className="freedoms">
            <div className="freedom">
              <span className="n">1</span>
              <h3>Freedom from hunger and thirst</h3>
              <p>Daily feeding at the shelter, starting every morning.</p>
            </div>
            <div className="freedom">
              <span className="n">2</span>
              <h3>Freedom from discomfort</h3>
              <p>A shelter cleaned inside and out every day.</p>
            </div>
            <div className="freedom">
              <span className="n">3</span>
              <h3>Freedom from pain, injury and disease</h3>
              <p>Rescue, treatment, diagnostics, vaccination and recovery care.</p>
            </div>
            <div className="freedom">
              <span className="n">4</span>
              <h3>Freedom to express normal behaviour</h3>
              <p>Adoption and fostering into homes once animals recover.</p>
            </div>
            <div className="freedom">
              <span className="n">5</span>
              <h3>Freedom from fear and distress</h3>
              <p>
                Shelter, protection and kindness, so animals can live without
                fear.
              </p>
            </div>
          </div>
          <p className="source-note">
            Source: World Organisation for Animal Health,{" "}
            <a
              href="https://www.woah.org/en/what-we-do/animal-health-and-welfare/animal-welfare/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Animal welfare
            </a>
            . The Five Freedoms were first set out by the UK Farm Animal Welfare
            Council.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Seen an animal that needs help?</h2>
              <p className="lede" style={{ margin: ".7rem 0 0" }}>
                Message us on WhatsApp with the location, and a photo if you can.
              </p>
            </div>
            <div className="cta-actions">
              <a
                className="btn btn-primary"
                href="https://wa.me/919053224341?text=Hi%2C%20I%20found%20an%20animal%20that%20needs%20help."
                target="_blank"
                rel="noopener noreferrer"
              >
                Report on WhatsApp
              </a>
              <a className="btn btn-outline" href="tel:+919053224341">
                Call +91 90532 24341
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
