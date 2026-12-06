import Link from "next/link";
import Icon from "@/components/Icon";
import Art from "@/components/Art";

export const metadata = {
  title: "About | Aashna by Rahul",
  description:
    "A veterinarian’s commitment to street and community animals, started in 2024.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Art name="dog" className="ph-art dog" />
          <p className="eyebrow">About us</p>
          <h1>About Aashna</h1>
          <p className="lede">
            A veterinarian’s commitment to street and community animals, started
            in 2024.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap">
          <h2 style={{ marginBottom: "1.8rem" }}>How it began</h2>
          <div className="timeline">
            <div className="tl">
              <h3>A commitment in 2024</h3>
              <p>
                Aashna by Rahul began with a commitment to help animals in need
                and give street and community animals compassionate, practical
                support.
              </p>
            </div>
            <div className="tl">
              <h3>Why we kept going</h3>
              <p>
                Seeing vulnerable animals suffer without timely food, medical care
                or protection made the resolve stronger.
              </p>
            </div>
            <div className="tl">
              <h3>What it took</h3>
              <p>
                Limited funds and urgent medical cases made it hard. Consistency,
                community support and focus on each animal’s needs kept the work
                going.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap founder">
          <div
            className="founder-art"
            role="img"
            aria-label="Dr. Rahul Malik, founder and veterinarian"
          >
            <Icon name="steth" />
            <b>Dr. Rahul Malik</b>
            <span>Founder and veterinarian</span>
          </div>
          <div>
            <h2>Meet Dr. Rahul Malik</h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Founder of Aashna by Rahul and a veterinarian committed to animal
              welfare.
            </p>
            <p>
              Every animal deserves safety, food, medical care and kindness,
              whether or not they have a home. Street animals are part of our
              communities and deserve to live without fear or neglect.
            </p>
            <blockquote className="founder-quote">
              Compassion should not depend on whether an animal has a home.
            </blockquote>
            <div className="edu">
              <span className="icon-tile c-b" style={{ width: 44, height: 44 }}>
                <Icon name="grad" />
              </span>
              <div>
                <h3>Veterinary education</h3>
                <p>
                  International Institute of Veterinary Education and Research,
                  Rohtak, Haryana, under Lala Lajpat Rai University of Veterinary
                  and Animal Sciences, Hisar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="vm">
            <div className="card">
              <span className="icon-tile c-r">
                <Icon name="heart" />
              </span>
              <h3>Our vision</h3>
              <p>
                Humane treatment, timely veterinary care, vaccination,
                sterilisation and responsible community support, accessible to
                every street animal.
              </p>
            </div>
            <div className="card">
              <span className="icon-tile c-a">
                <Icon name="bolt" />
              </span>
              <h3>Our mission</h3>
              <p>
                A stronger, transparent and sustainable initiative reaching more
                animals through rescue, treatment, prevention, adoption and
                community awareness.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Our values, and how we live them</h2>
              <p className="lede">
                Each value comes with what it looks like in our daily work, and a
                promise you can hold us to.
              </p>
            </div>
          </div>
          <div className="value-grid">
            <article className="value">
              <div className="value-top">
                <h3>Compassion</h3>
                <p>Care should not depend on whether an animal has a home.</p>
              </div>
              <div className="value-body">
                <div>
                  <h4>In practice</h4>
                  <ul>
                    <li>We help street and community animals, not only owned pets.</li>
                    <li>Dogs, cats, birds and large animals are all taken in.</li>
                  </ul>
                </div>
                <div className="promise">
                  <h4>Hold us to it</h4>
                  No animal is refused care because it has no owner.
                </div>
              </div>
            </article>
            <article className="value">
              <div className="value-top">
                <h3>Humane treatment</h3>
                <p>
                  Every animal is handled and treated the kindest way medicine
                  allows.
                </p>
              </div>
              <div className="value-body">
                <div>
                  <h4>In practice</h4>
                  <ul>
                    <li>Treatment is led by a qualified veterinarian.</li>
                    <li>
                      We manage populations through sterilisation and vaccination,
                      never through cruelty.
                    </li>
                  </ul>
                </div>
                <div className="promise">
                  <h4>Hold us to it</h4>
                  Medical decisions are made or supervised by a veterinarian.
                </div>
              </div>
            </article>
            <article className="value">
              <div className="value-top">
                <h3>Transparency</h3>
                <p>Donors should see exactly where their money goes.</p>
              </div>
              <div className="value-body">
                <div>
                  <h4>In practice</h4>
                  <ul>
                    <li>
                      We publish what donations pay for, from food and medicines
                      to staff, electricity and land rent.
                    </li>
                    <li>We state our 80G status plainly: in process.</li>
                  </ul>
                </div>
                <div className="promise">
                  <h4>Hold us to it</h4>
                  Receipts and a spending breakdown are available on request.
                </div>
              </div>
            </article>
            <article className="value">
              <div className="value-top">
                <h3>Responsibility</h3>
                <p>To the animals, and to the people who live alongside them.</p>
              </div>
              <div className="value-body">
                <div>
                  <h4>In practice</h4>
                  <ul>
                    <li>Vaccination protects communities as well as animals.</li>
                    <li>
                      We coordinate with other veterinary professionals on complex
                      cases.
                    </li>
                  </ul>
                </div>
                <div className="promise">
                  <h4>Hold us to it</h4>
                  We work within India’s animal welfare laws.
                </div>
              </div>
            </article>
            <article className="value">
              <div className="value-top">
                <h3>Consistency</h3>
                <p>Animals need care every day, not only when it is easy.</p>
              </div>
              <div className="value-body">
                <div>
                  <h4>In practice</h4>
                  <ul>
                    <li>
                      Every day starts with feeding, then treatment, then a full
                      shelter clean.
                    </li>
                    <li>
                      This routine has kept Aashna going since 2024, even with
                      limited funds.
                    </li>
                  </ul>
                </div>
                <div className="promise">
                  <h4>Hold us to it</h4>
                  Daily food, care and a clean space for every animal in our
                  shelter.
                </div>
              </div>
            </article>
            <article className="value">
              <div className="value-top">
                <h3>Respect for every life</h3>
                <p>Big or small, every life counts the same.</p>
              </div>
              <div className="value-body">
                <div>
                  <h4>In practice</h4>
                  <ul>
                    <li>
                      The same standard of care for a street puppy, an injured
                      bird or a large animal.
                    </li>
                    <li>
                      Adoption and fostering give recovered animals a future.
                    </li>
                  </ul>
                </div>
                <div className="promise">
                  <h4>Hold us to it</h4>
                  Every animal is cared for according to its own needs.
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Help us keep going</h2>
              <p className="lede" style={{ margin: ".7rem 0 0" }}>
                Your support pays for food, medicines, treatment and the shelter
                itself.
              </p>
            </div>
            <div className="cta-actions">
              <Link className="btn btn-accent" href="/donate">
                <Icon name="heart" />
                Donate
              </Link>
              <Link className="btn btn-outline" href="/get-involved">
                Volunteer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
