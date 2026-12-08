"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import CopyButton from "./CopyButton";

const UPI_ID = "9053224341@ptsbi";
const BASE_UPI =
  "upi://pay?pa=9053224341@ptsbi&pn=" +
  encodeURIComponent("Rahul Kumar") +
  "&cu=INR&tn=" +
  encodeURIComponent("Donation to Aashna by Rahul");

const AMOUNTS = [
  { amt: 0, label: "Any amount" },
  { amt: 500, label: "₹500" },
  { amt: 1000, label: "₹1,000" },
  { amt: 2500, label: "₹2,500" },
];

function rupees(a) {
  return `₹${a.toLocaleString("en-IN")}`;
}

function parseAmt(raw) {
  const n = Number(raw || 0);
  return AMOUNTS.some((a) => a.amt === n) ? n : 0;
}

export default function DonatePay() {
  const searchParams = useSearchParams();
  const fromQuery = parseAmt(searchParams.get("amt"));
  const [amt, setAmt] = useState(fromQuery);
  const [synced, setSynced] = useState(fromQuery);

  if (fromQuery !== synced) {
    setSynced(fromQuery);
    setAmt(fromQuery);
  }

  const upi = useMemo(() => BASE_UPI + (amt ? `&am=${amt}` : ""), [amt]);
  const note = amt
    ? `QR set to ${rupees(amt)}.`
    : "Enter any amount in your app.";

  return (
    <div className="pay">
      <h3>Pay by UPI</h3>
      <div className="amts amts-sm" role="group" aria-label="Choose an amount">
        {AMOUNTS.map((item) => (
          <button
            key={item.amt}
            type="button"
            className="amt"
            aria-pressed={amt === item.amt}
            onClick={() => setAmt(item.amt)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div id="qr" role="img" aria-label={`UPI QR code for ${UPI_ID}`}>
        <QRCodeSVG
          value={upi}
          size={176}
          bgColor="#ffffff"
          fgColor="#0B504C"
          level="M"
        />
      </div>
      <p className="qr-hint">
        <span aria-live="polite">{note}</span> Scan with Google Pay, PhonePe,
        Paytm or any UPI app.
      </p>
      <dl style={{ margin: ".6rem 0 1rem" }}>
        <div className="field">
          <div className="field-main">
            <dt>UPI ID</dt>
            <dd>{UPI_ID}</dd>
          </div>
          <CopyButton value={UPI_ID} label="Copy UPI ID" />
        </div>
      </dl>
      <a className="btn btn-accent" id="upi-link" href={upi} style={{ width: "100%" }}>
        Pay with a UPI app
      </a>
      <a
        className="btn btn-outline btn-wide"
        href="https://wa.me/919053224341?text=Hi%2C%20I%20have%20donated%20to%20Aashna%20by%20Rahul%20and%20would%20like%20a%20receipt.%20Sharing%20my%20payment%20details."
        target="_blank"
        rel="noopener noreferrer"
      >
        Get a receipt on WhatsApp
      </a>
    </div>
  );
}
