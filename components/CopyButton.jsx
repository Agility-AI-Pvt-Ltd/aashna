"use client";

import { useState } from "react";

function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 1800);
}

function fallbackCopy(text) {
  const a = document.createElement("textarea");
  a.value = text;
  a.style.position = "fixed";
  a.style.opacity = "0";
  document.body.appendChild(a);
  a.select();
  try {
    document.execCommand("copy");
  } catch {
    /* ignore */
  }
  document.body.removeChild(a);
}

export default function CopyButton({ value, label }) {
  const [done, setDone] = useState(false);

  async function onCopy() {
    const finish = () => {
      setDone(true);
      showToast(`${value} copied`);
      setTimeout(() => setDone(false), 1800);
    };
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        fallbackCopy(value);
      }
      finish();
    } catch {
      fallbackCopy(value);
      finish();
    }
  }

  return (
    <button
      type="button"
      className={`copy${done ? " done" : ""}`}
      aria-label={label || `Copy ${value}`}
      onClick={onCopy}
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}
