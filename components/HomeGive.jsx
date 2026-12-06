"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import Art from "./Art";

const AMOUNTS = [
  { amt: 500, label: "₹500" },
  { amt: 1000, label: "₹1,000" },
  { amt: 2500, label: "₹2,500" },
  { amt: 0, label: "Other amount" },
];

function rupees(a) {
  return `₹${a.toLocaleString("en-IN")}`;
}

export default function HomeGive() {
  const [amt, setAmt] = useState(1000);

  return (
    <section className="give">
      <div className="wrap give-grid">
        <div className="give-copy">
          <p className="eyebrow">Give today</p>
          <h2>Help us reach the next animal.</h2>
          <p className="lede">
            Your support pays for food, medicines, treatment and the shelter
            itself.
          </p>
          <div className="amts" role="group" aria-label="Choose an amount">
            {AMOUNTS.map((item) => (
              <button
                key={item.amt}
                type="button"
                className="amt"
                data-amt={item.amt}
                aria-pressed={amt === item.amt}
                onClick={() => setAmt(item.amt)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <Link
            className="btn btn-dark btn-lg"
            href={amt ? `/donate?amt=${amt}` : "/donate"}
          >
            <Icon name="heart" />
            <span>{amt ? `Donate ${rupees(amt)}` : "Choose your amount"}</span>
          </Link>
          <p className="give-note">
            Pay by UPI or bank transfer. 80G registration is in process.
          </p>
        </div>
        <Art name="dog" className="give-art" />
      </div>
    </section>
  );
}
