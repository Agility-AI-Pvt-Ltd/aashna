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
              <b>
                <Counter to={27} />
              </b>
              <span>vaccinations a day, on average</span>
            </div>
            <div className="panel">
              <b>
                <Counter to={3} />
              </b>
              <span>rescues a day, on average</span>
            </div>
            <div className="panel">
              <b>
                <Counter to={3} />
              </b>
              <span>treatments a day, on average</span>
            </div>
          </div>
          <p className="stats-note">
            Daily averages are the 12-month totals divided by 365 and rounded.
          </p>
        </div>
      </section>
    </>
  );
}
