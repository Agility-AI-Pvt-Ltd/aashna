import Counter from "./Counter";

const DEFAULT_ITEMS = [
  { to: 10000, label: "vaccinated" },
  { to: 1000, label: "rescued" },
  { to: 1000, label: "treated" },
  { to: 150, label: "sterilised" },
  { to: 100, label: "adopted" },
];

export default function Stats({
  items = DEFAULT_ITEMS,
  style,
  "aria-label": ariaLabel = "Impact in the last 12 months",
}) {
  return (
    <div className="stats" style={style} aria-label={ariaLabel}>
      {items.map((item) => (
        <div className="stat" key={item.label}>
          <b>
            <Counter to={item.to} />
            {item.suffix ?? "+"}
          </b>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
