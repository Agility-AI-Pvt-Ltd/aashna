"use client";

import { QRCodeSVG } from "qrcode.react";
import CopyButton from "./CopyButton";

const UPI_ID = "9053224341@ptsbi";
const UPI =
  "upi://pay?pa=9053224341@ptsbi&pn=" +
  encodeURIComponent("Rahul Kumar") +
  "&cu=INR&tn=" +
  encodeURIComponent("Donation to Aashna by Rahul");

export default function UpiQr() {
  return (
    <div className="pay">
      <h3>Pay by UPI</h3>
      <div id="qr" aria-label="UPI QR code">
        <QRCodeSVG
          value={UPI}
          size={176}
          bgColor="#ffffff"
          fgColor="#0B504C"
          level="M"
        />
      </div>
      <p className="qr-hint">Scan with Google Pay, PhonePe, Paytm or any UPI app.</p>
      <dl style={{ margin: ".6rem 0 1rem" }}>
        <div className="field">
          <div className="field-main">
            <dt>UPI ID</dt>
            <dd>{UPI_ID}</dd>
          </div>
          <CopyButton value={UPI_ID} />
        </div>
      </dl>
      <a className="btn btn-primary" href={UPI} style={{ width: "100%" }}>
        Pay with a UPI app
      </a>
    </div>
  );
}
