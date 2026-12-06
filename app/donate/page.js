import Icon from "@/components/Icon";
import CopyButton from "@/components/CopyButton";
import UpiQr from "@/components/UpiQr";

export const metadata = {
  title: "Donate | Aashna by Rahul",
  description: "Pay by UPI from any app, or transfer directly to the bank account.",
};

export default function DonatePage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Donate to Aashna</h1>
          <p className="lede">
            Pay by UPI from any app, or transfer directly to the bank account.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap">
          <div className="pay-grid">
            <UpiQr />
            <div className="pay">
              <h3>Bank transfer</h3>
              <dl style={{ margin: 0 }}>
                <div className="field">
                  <div className="field-main">
                    <dt>Account name</dt>
                    <dd>Rahul Kumar</dd>
                  </div>
                  <CopyButton value="Rahul Kumar" />
                </div>
                <div className="field">
                  <div className="field-main">
                    <dt>Account number</dt>
                    <dd>19020110038628</dd>
                  </div>
                  <CopyButton value="19020110038628" />
                </div>
                <div className="field">
                  <div className="field-main">
                    <dt>IFSC</dt>
                    <dd>UCBA0001902</dd>
                  </div>
                  <CopyButton value="UCBA0001902" />
                </div>
                <div className="field">
                  <div className="field-main">
                    <dt>Bank and branch</dt>
                    <dd>UCO Bank, SSS Rohtak</dd>
                  </div>
                </div>
              </dl>
              <div className="notice">
                <p>
                  <b>80G registration is in process.</b> Donations are not yet
                  eligible for tax deduction under Section 80G. For a receipt, call
                  or WhatsApp 9053224341 or email rahulmalikvs@gmail.com.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 style={{ marginBottom: "1.6rem" }}>Where your donation goes</h2>
          <div className="uses">
            <div className="use">
              <span className="icon-tile c-k">
                <Icon name="food" />
              </span>
              Food
            </div>
            <div className="use">
              <span className="icon-tile c-b">
                <Icon name="steth" />
              </span>
              Vet consultations
            </div>
            <div className="use">
              <span className="icon-tile c-r">
                <Icon name="pill" />
              </span>
              Medicines and diagnostics
            </div>
            <div className="use">
              <span className="icon-tile c-a">
                <Icon name="bolt" />
              </span>
              Emergency treatment
            </div>
            <div className="use">
              <span className="icon-tile c-p">
                <Icon name="syringe" />
              </span>
              Vaccination
            </div>
            <div className="use">
              <span className="icon-tile c-b">
                <Icon name="shield" />
              </span>
              Sterilisation
            </div>
            <div className="use">
              <span className="icon-tile c-r">
                <Icon name="heart" />
              </span>
              Recovery care
            </div>
            <div className="use">
              <span className="icon-tile c-k">
                <Icon name="home" />
              </span>
              Staff salaries, electricity and shelter land rent
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
