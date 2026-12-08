import Link from "next/link";
import Icon from "@/components/Icon";
import Art from "@/components/Art";
import Counter from "@/components/Counter";
import Stats from "@/components/Stats";
import Waffles from "@/components/Waffles";

export const metadata = {
  title: "Impact | Aashna by Rahul",
  description: "What the last 12 months looked like, in numbers.",
};

export default function ImpactPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Art name="bird" className="ph-art bird" />
          <p className="eyebrow">Last 12 months</p>
          <h1>Our impact</h1>
          <p className="lede">What the last 12 months looked like, in numbers.</p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap">
          <Stats style={{ marginTop: 0 }} />
          <Waffles />
          <div className="perday">
            <div className="panel">
              <span className="icon-tile c-a">
                <Icon name="syringe" />
              </span>
              <div>
                <b>
                  <Counter to={27} />
                </b>
                <small>vaccinations a day, on average</small>
              </div>
            </div>
            <div className="panel">
              <span className="icon-tile c-r">
                <Icon name="truck" />
              </span>
              <div>
                <b>
                  <Counter to={3} />
                </b>
                <small>rescues a day, on average</small>
              </div>
            </div>
            <div className="panel">
              <span className="icon-tile c-b">
                <Icon name="steth" />
              </span>
              <div>
                <b>
                  <Counter to={3} />
                </b>
                <small>treatments a day, on average</small>
              </div>
            </div>
          </div>
          <p className="stats-note">
            Daily averages are the 12-month totals divided by 365 and rounded.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Help us reach more animals</h2>
              <p className="lede" style={{ margin: ".7rem 0 0" }}>
                Donations support food, veterinary consultations, medicines,
                emergency treatment, vaccination and sterilisation.
              </p>
            </div>
            <div className="cta-actions">
              <Link className="btn btn-accent" href="/donate">
                <Icon name="heart" />
                Donate
              </Link>
              <Link className="btn btn-outline" href="/partner">
                Partner with us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
