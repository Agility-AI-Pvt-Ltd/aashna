import Link from "next/link";
import Icon from "@/components/Icon";
import Art from "@/components/Art";
import Counter from "@/components/Counter";
import Stats from "@/components/Stats";

export const metadata = {
  title: "Partner with us | Aashna by Rahul",
  description:
    "For CSR teams, foundations and animal welfare funders who want measurable, vet-led work on the ground in Delhi NCR.",
};

export default function PartnerPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Art name="dog" className="ph-art dog" />
          <p className="eyebrow">For companies and foundations</p>
          <h1>Partner with Aashna</h1>
          <p className="lede">
            For CSR teams, foundations and animal welfare funders who want
            measurable, vet-led work on the ground in Delhi NCR.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-accent"
              href="mailto:rahulmalikvs@gmail.com?subject=Partnership%20enquiry%3A%20Aashna%20by%20Rahul"
            >
              Request a partnership proposal
            </a>
            <a
              className="btn btn-outline"
              href="https://wa.me/919053224341?text=Hi%2C%20I%20would%20like%20to%20discuss%20a%20partnership%20with%20Aashna%20by%20Rahul."
              target="_blank"
              rel="noopener noreferrer"
            >
              Talk on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap">
          <h2 style={{ marginBottom: "1.6rem" }}>Why this work matters</h2>
          <div className="why">
            <div className="panel">
              <b>
                <Counter to={36} />%
              </b>
              <p>
                of the world’s human rabies deaths transmitted by dogs occur in
                India.
              </p>
              <small>
                Source: WHO
                <sup>
                  <a href="#src1">1</a>
                </sup>
              </small>
            </div>
            <div className="panel">
              <b>2030</b>
              <p>
                India’s national target for zero dog-mediated human rabies deaths,
                through mass dog vaccination.
              </p>
              <small>
                Source: WHO, NAPRE
                <sup>
                  <a href="#src1">1</a>
                </sup>
              </small>
            </div>
            <div className="panel">
              <b>ABC</b>
              <p>
                India’s Animal Birth Control Rules, 2023 call for dogs to be
                sterilised, vaccinated and returned to their area.
              </p>
              <small>
                Source: ABC Rules, 2023
                <sup>
                  <a href="#src3">3</a>
                </sup>
              </small>
            </div>
            <div className="panel">
              <b>(iv)</b>
              <p>
                Animal welfare is named as an eligible CSR activity in Schedule
                VII of the Companies Act, 2013.
              </p>
              <small>
                Source: Companies Act
                <sup>
                  <a href="#src2">2</a>
                </sup>
              </small>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Our track record so far</h2>
              <p className="lede">
                Since 2024, led by veterinarian Dr. Rahul Malik from our shelter in
                Sector 70, Noida. Figures are for the last 12 months.
              </p>
            </div>
            <Link className="text-link" href="/impact">
              See impact charts
            </Link>
          </div>
          <Stats style={{ marginTop: 0 }} />
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Ways to partner</h2>
              <p className="lede">
                Fund a programme, cover running costs, give in kind or bring your
                team. We cost each option in a proposal for you.
              </p>
            </div>
          </div>
          <div className="cards models">
            <div className="card">
              <span className="icon-tile c-b">
                <Icon name="syringe" />
              </span>
              <h3>Vaccination drives</h3>
              <p>Protect animals and communities from preventable disease.</p>
              <ul>
                <li>Supports India’s rabies elimination goal</li>
                <li>Reported as animals vaccinated</li>
              </ul>
            </div>
            <div className="card">
              <span className="icon-tile c-p">
                <Icon name="shield" />
              </span>
              <h3>Sterilisation support</h3>
              <p>Humane population management for healthier streets.</p>
              <ul>
                <li>Surgery, medicines and recovery care</li>
                <li>Reported as animals sterilised</li>
              </ul>
            </div>
            <div className="card">
              <span className="icon-tile c-r">
                <Icon name="truck" />
              </span>
              <h3>Rescue and emergency care</h3>
              <p>Fund the response when an animal is found hurt or sick.</p>
              <ul>
                <li>Emergency treatment and diagnostics</li>
                <li>Reported as animals rescued and treated</li>
              </ul>
            </div>
            <div className="card">
              <span className="icon-tile c-k">
                <Icon name="home" />
              </span>
              <h3>Shelter running costs</h3>
              <p>Keep the shelter open and every animal fed and cared for.</p>
              <ul>
                <li>Food, staff salaries, electricity and land rent</li>
                <li>Reported as monthly shelter costs covered</li>
              </ul>
            </div>
            <div className="card">
              <span className="icon-tile c-a">
                <Icon name="food" />
              </span>
              <h3>In-kind support</h3>
              <p>Give what the shelter uses every day.</p>
              <ul>
                <li>Animal food, medicines and transport</li>
                <li>Acknowledged with a receipt of goods</li>
              </ul>
            </div>
            <div className="card">
              <span className="icon-tile c-b">
                <Icon name="users" />
              </span>
              <h3>Employee volunteering</h3>
              <p>Bring your team to the shelter or the community.</p>
              <ul>
                <li>Feeding, awareness drives, fundraising, social media</li>
                <li>Planned around your team’s schedule</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap receive">
          <div>
            <h2 style={{ marginBottom: "1.4rem" }}>What partners receive</h2>
            <ul className="checks">
              <li>
                <div>
                  <b>A clear proposal</b>
                  <span>
                    Scope, budget, timelines and the outcomes we will report.
                  </span>
                </div>
              </li>
              <li>
                <div>
                  <b>Regular updates</b>
                  <span>
                    Numbers, photos and individual animal stories from the work
                    you fund.
                  </span>
                </div>
              </li>
              <li>
                <div>
                  <b>A utilisation statement</b>
                  <span>How your contribution was spent, line by line.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Shelter visits</b>
                  <span>
                    See the work yourself at our shelter in Sector 70, Noida.
                  </span>
                </div>
              </li>
              <li>
                <div>
                  <b>Volunteer days</b>
                  <span>Hands-on time for your employees with our team.</span>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h2 style={{ marginBottom: "1.4rem" }}>Governance and compliance</h2>
            <table className="comp">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Founder and lead veterinarian</td>
                  <td>
                    <span className="chip chip-ok">Dr. Rahul Malik</span>
                  </td>
                </tr>
                <tr>
                  <td>Working since</td>
                  <td>
                    <span className="chip chip-ok">2024</span>
                  </td>
                </tr>
                <tr>
                  <td>Dedicated shelter</td>
                  <td>
                    <span className="chip chip-ok">Sector 70, Noida</span>
                  </td>
                </tr>
                <tr>
                  <td>80G approval</td>
                  <td>
                    <span className="chip chip-wait">In process</span>
                  </td>
                </tr>
                <tr>
                  <td>Legal registration (trust, society or Section 8)</td>
                  <td>
                    <span className="chip chip-req">On request</span>
                  </td>
                </tr>
                <tr>
                  <td>12A registration</td>
                  <td>
                    <span className="chip chip-req">On request</span>
                  </td>
                </tr>
                <tr>
                  <td>CSR-1 registration with MCA</td>
                  <td>
                    <span className="chip chip-req">On request</span>
                  </td>
                </tr>
                <tr>
                  <td>AWBI recognition</td>
                  <td>
                    <span className="chip chip-req">On request</span>
                  </td>
                </tr>
                <tr>
                  <td>Accounts and bank statements</td>
                  <td>
                    <span className="chip chip-req">On request</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="source-note">
              Companies funding CSR through an implementing agency generally
              require Section 8, trust or society registration, 12A and 80G, CSR-1
              registration and a three-year track record.
              <sup>
                <a href="#src4">4</a>
              </sup>{" "}
              Ask us about the right route for your organisation.
            </p>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 style={{ marginBottom: "1.6rem" }}>How a partnership starts</h2>
          <ol className="steps3">
            <li>
              <h3>Talk to us</h3>
              <p>Tell us your focus area, budget range and location preferences.</p>
            </li>
            <li>
              <h3>Get a proposal</h3>
              <p>
                We send scope, costs, timelines and the outcomes we will report.
              </p>
            </li>
            <li>
              <h3>Track the impact</h3>
              <p>
                Receive updates, visit the shelter and get a utilisation
                statement.
              </p>
            </li>
          </ol>
          <div className="cta" style={{ marginTop: "2rem" }}>
            <div>
              <h2>Start a conversation</h2>
              <p className="lede" style={{ margin: ".7rem 0 0" }}>
                Email rahulmalikvs@gmail.com or call +91 90532 24341.
              </p>
            </div>
            <div className="cta-actions">
              <a
                className="btn btn-primary"
                href="mailto:rahulmalikvs@gmail.com?subject=Partnership%20enquiry%3A%20Aashna%20by%20Rahul"
              >
                Request a proposal
              </a>
            </div>
          </div>
          <div className="sources" style={{ marginTop: "2.5rem" }}>
            <b>Sources</b>
            <ol>
              <li id="src1">
                World Health Organization,{" "}
                <a
                  href="https://www.who.int/news/item/25-10-2021-adopt-one-health-stop-rabies-india-launches-new-national-action-plan-for-dog-mediated-rabies-elimination-by-2030"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  India launches national action plan for dog mediated rabies
                  elimination by 2030
                </a>{" "}
                (2021).
              </li>
              <li id="src2">
                Companies Act, 2013,{" "}
                <a
                  href="https://ca2013.com/schedule/schedule7-3/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Schedule VII, item (iv)
                </a>
                .
              </li>
              <li id="src3">
                Animal Birth Control Rules, 2023, summary via{" "}
                <a
                  href="https://en.vikaspedia.in/health/nrhm/national-health-policies/animal-birth-control-rules-2023-notified-by-central-government"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vikaspedia (source: PIB)
                </a>
                .
              </li>
              <li id="src4">
                Companies (CSR Policy) Rules, 2014,{" "}
                <a
                  href="https://ca2013.com/?p=9572"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Rule 4
                </a>
                , as amended in 2021.
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
