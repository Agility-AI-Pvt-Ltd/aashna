"use client";

import { useEffect } from "react";

const SELECTOR =
  ".sec-head, .cards > *, .timeline > *, .day-steps > li, .help-card, .story > *, .value, .freedom, .panel, .pay, .founder > *, .steps3 > li, .use, .checks > li, .svc > li, .nums-grid > *, .tl";

export default function ScrollFx() {
  useEffect(() => {
    document.documentElement.classList.add("js");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const fo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("shown");
          fo.unobserve(e.target);
          const el = e.target;
          setTimeout(() => {
            el.classList.remove("fade", "shown");
            el.style.transitionDelay = "";
          }, 1300);
        });
      },
      { threshold: 0.08 },
    );

    document.querySelectorAll(SELECTOR).forEach((el) => {
      const i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.classList.add("fade");
      el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
      fo.observe(el);
    });

    return () => fo.disconnect();
  }, []);

  return null;
}
