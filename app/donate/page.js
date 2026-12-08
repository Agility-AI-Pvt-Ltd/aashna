import { Suspense } from "react";
import Icon from "@/components/Icon";
import Art from "@/components/Art";
import CopyButton from "@/components/CopyButton";
import DonatePay from "@/components/DonatePay";

export const metadata = {
  title: "Donate | Aashna by Rahul",
  description: "Pay by UPI from any app, or transfer directly to the bank account.",
};

function DonatePayFallback() {
  return (
    <div className="pay">
      <h3>Pay by UPI</h3>
      <p className="qr-hint">Loading payment options…</p>
    </div>
  );
}

export default function DonatePage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Art name="cat" className="ph-art cat" />
          <p className="eyebrow">Support the shelter</p>
          <h1>Donate to Aashna</h1>
          <p className="lede">
            Pay by UPI from any app, or transfer directly to the bank account.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap">
          <div className="pay-grid">
            <Suspense fallback={<DonatePayFallback />}>
              <DonatePay />
            </Suspense>
            <div className="pay">
              <h3>Bank transfer</h3>
              <dl style={{ margin: 0 }}>
                <div className="field">
                  <div className="field-main">
                    <dt>Account name</dt>
                    <dd>Rahul Kumar</dd>
                  </div>
                  <CopyButton value="Rahul Kumar" label="Copy account name" />
                </div>
                <div className="field">
                  <div className="field-main">
                    <dt>Account number</dt>
                    <dd>19020110038628</dd>
                  </div>
                  <CopyButton
                    value="19020110038628"
                    label="Copy account number"
                  />
                </div>
                <div className="field">
                  <div className="field-main">
                    <dt>IFSC</dt>
                    <dd>UCBA0001902</dd>
                  </div>
                  <CopyButton value="UCBA0001902" label="Copy IFSC code" />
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
          <p className="eyebrow">How it works</p>
          <h2 style={{ marginBottom: "1.6rem" }}>Donating takes a minute</h2>
          <ol className="steps3">
            <li>
              <h3>Scan or copy</h3>
              <p>Scan the QR code with any UPI app, or copy the bank details above.</p>
            </li>
            <li>
              <h3>Send your gift</h3>
              <p>Pay any amount you choose from your UPI or banking app.</p>
            </li>
            <li>
              <h3>Ask for a receipt</h3>
              <p>
                Message us your payment details on WhatsApp and we will send a
                receipt.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow">Your money at work</p>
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
