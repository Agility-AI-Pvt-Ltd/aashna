"use client";

import Reveal from "./Reveal";

function MiniWaffle({ units }) {
  const full = Math.floor(units);
  const half = units - full >= 0.5;
  const squares = [];
  for (let i = 0; i < full; i++) squares.push(<i key={i} />);
  if (half) squares.push(<i key="half" className="half" />);
  return <div className="sq">{squares}</div>;
}

export default function Waffles() {
  const cells = Array.from({ length: 100 }, (_, i) => (
    <i
      key={i}
      className="on"
      style={{
        background: i < 10 ? "var(--arches)" : undefined,
        transitionDelay: `${i * 12}ms`,
      }}
    />
  ));

  return (
    <div className="chart-grid" style={{ marginTop: "1.2rem" }}>
      <Reveal className="panel">
        <h3>Animals helped, by type of care</h3>
        <p className="sub">Last 12 months, approximate</p>
        <div className="bars">
          <div className="bar-row">
            <span className="lbl">Rescued</span>
            <div className="track">
              <div className="fill f-r" style={{ "--w": "100%" }} />
            </div>
            <span className="val">1,000+</span>
          </div>
          <div className="bar-row">
            <span className="lbl">Treated</span>
            <div className="track">
              <div className="fill f-b" style={{ "--w": "100%" }} />
            </div>
            <span className="val">1,000+</span>
          </div>
          <div className="bar-row">
            <span className="lbl">Sterilised</span>
            <div className="track">
              <div className="fill f-a" style={{ "--w": "15%" }} />
            </div>
            <span className="val">150+</span>
          </div>
          <div className="bar-row">
            <span className="lbl">Adopted</span>
            <div className="track">
              <div className="fill f-p" style={{ "--w": "10%" }} />
            </div>
            <span className="val">100+</span>
          </div>
        </div>
        <div className="mini-waffles" style={{ marginTop: "2rem" }}>
          <p className="sub" style={{ margin: 0 }}>
            Each square is 100 animals
          </p>
          <div className="mw" style={{ "--c": "var(--rausch)" }}>
            <span>Rescued</span>
            <MiniWaffle units={10} />
          </div>
          <div className="mw" style={{ "--c": "var(--rausch)" }}>
            <span>Treated</span>
            <MiniWaffle units={10} />
          </div>
          <div className="mw" style={{ "--c": "var(--babu)" }}>
            <span>Sterilised</span>
            <MiniWaffle units={1.5} />
          </div>
          <div className="mw" style={{ "--c": "var(--babu)" }}>
            <span>Adopted</span>
            <MiniWaffle units={1} />
          </div>
        </div>
      </Reveal>
      <Reveal className="panel">
        <h3>Vaccination at scale</h3>
        <p className="sub">
          10,000+ vaccinated, ten times the number rescued. Each square is 100 animals.
        </p>
        <div className="waffle-wrap">
          <div
            className="waffle"
            aria-label="100 squares, each 100 vaccinated animals. 10 squares mark the number of animals rescued for comparison."
          >
            {cells}
          </div>
          <div className="legend">
            <span style={{ "--c": "var(--babu)" }}>Vaccinated</span>
            <span style={{ "--c": "var(--arches)" }}>Rescued, for comparison</span>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
