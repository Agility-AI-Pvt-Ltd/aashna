"use client";

import { useMemo, useState } from "react";
import Icon from "./Icon";

const ROLES = [
  { value: "Feeding", icon: "food" },
  { value: "Rescue support", icon: "paw" },
  { value: "Transport", icon: "truck" },
  { value: "Fundraising", icon: "heart" },
  { value: "Social media", icon: "camera" },
  { value: "Awareness drives", icon: "mega" },
];

const PHONE = "919053224341";

export default function VolunteerForm() {
  const [selected, setSelected] = useState([]);

  const href = useMemo(() => {
    const msg =
      "Hi, I would like to volunteer with Aashna by Rahul" +
      (selected.length ? ` for: ${selected.join(", ")}.` : ".");
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  }, [selected]);

  function toggle(role) {
    setSelected((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
    );
  }

  return (
    <div className="pay">
      <h3>Volunteer with us</h3>
      <fieldset className="roles">
        <legend>Pick what you would like to help with</legend>
        {ROLES.map((role, i) => {
          const id = `r${i + 1}`;
          const checked = selected.includes(role.value);
          return (
            <div className="role" key={role.value}>
              <input
                type="checkbox"
                id={id}
                value={role.value}
                checked={checked}
                onChange={() => toggle(role.value)}
              />
              <label htmlFor={id}>
                <Icon name={role.icon} />
                {role.value}
              </label>
            </div>
          );
        })}
      </fieldset>
      <a
        className="btn btn-primary"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        Send on WhatsApp
      </a>
      <p className="small">
        Opens WhatsApp with a message to the team listing what you picked. Prefer
        email? Write to{" "}
        <a href="mailto:rahulmalikvs@gmail.com?subject=Volunteering%20with%20Aashna">
          rahulmalikvs@gmail.com
        </a>
        .
      </p>
    </div>
  );
}
