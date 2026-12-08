import Link from "next/link";
import Icon from "@/components/Icon";
import Art from "@/components/Art";
import VolunteerForm from "@/components/VolunteerForm";

export const metadata = {
  title: "Get involved | Aashna by Rahul",
  description: "Hands, skills and time keep the shelter going too.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Art name="dog" className="ph-art dog" />
          <p className="eyebrow">Volunteer, foster, adopt</p>
          <h1>Get involved</h1>
          <p className="lede">Hands, skills and time keep the shelter going too.</p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap inv-grid">
          <VolunteerForm />
          <div className="side">
            <div className="foster">
              <span className="icon-tile">
                <Icon name="home" />
              </span>
              <h3>Foster or adopt</h3>
              <p>
                Open your home to a recovering animal for a few weeks, or for
                good. Message us and we will tell you who is ready.
              </p>
              <a
                className="btn"
                href="https://wa.me/919053224341?text=Hi%2C%20I%20would%20like%20to%20foster%20or%20adopt%20an%20animal%20from%20Aashna."
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask about adoption
              </a>
            </div>
            <div className="short">
              <h3>Short on time?</h3>
              <p>
                A donation helps cover food, medicines and treatment for the
                animals in our care.
              </p>
              <Link className="btn btn-accent" href="/donate">
                <Icon name="heart" />
                Donate instead
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow">Find us</p>
          <h2 style={{ marginBottom: "1.6rem" }}>Visit or contact us</h2>
          <div className="contact-grid">
            <ul className="contacts">
              <li>
                <span className="icon-tile c-r">
                  <Icon name="pin" />
                </span>
                <div>
                  <span className="k">Shelter</span>
                  <span className="v">
                    Plot no. 64, Block A, Sector 70, Basi Bahuddin Nagar, Noida, UP
                    201316
                  </span>
                </div>
              </li>
              <li>
                <span className="icon-tile c-b">
                  <Icon name="phone" />
                </span>
                <div>
                  <span className="k">Phone and WhatsApp</span>
                  <a className="v" href="tel:+919053224341">
                    +91 90532 24341
                  </a>
                </div>
              </li>
              <li>
                <span className="icon-tile c-a">
                  <Icon name="mail" />
                </span>
                <div>
                  <span className="k">Email</span>
                  <a className="v" href="mailto:rahulmalikvs@gmail.com">
                    rahulmalikvs@gmail.com
                  </a>
                </div>
              </li>
              <li>
                <span className="icon-tile c-p">
                  <Icon name="camera" />
                </span>
                <div>
                  <span className="k">Instagram</span>
                  <a
                    className="v"
                    href="https://www.instagram.com/aashnabyrahul/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @aashnabyrahul
                  </a>
                </div>
              </li>
              <li>
                <span className="icon-tile c-k">
                  <Icon name="fb" />
                </span>
                <div>
                  <span className="k">Facebook</span>
                  <a
                    className="v"
                    href="https://www.facebook.com/search/top?q=Rahul%20Malik%20Aashna"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Rahul Malik
                  </a>
                </div>
              </li>
              <li>
                <a
                  className="btn btn-outline"
                  href="https://www.google.com/maps/search/?api=1&query=Plot+64+Block+A+Sector+70+Noida+201316"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
              </li>
            </ul>
            <div className="map">
              <iframe
                title="Map of the Aashna by Rahul shelter, Sector 70, Noida"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Plot+64+Block+A+Sector+70+Noida+Uttar+Pradesh+201316&output=embed"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
