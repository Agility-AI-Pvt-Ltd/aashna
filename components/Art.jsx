const VIEWBOX = {
  dog: "0 0 240 260",
  cat: "0 0 220 240",
  bird: "0 0 124 100",
};

export default function Art({ name, className = "", ...props }) {
  return (
    <svg
      className={className}
      viewBox={VIEWBOX[name]}
      aria-hidden="true"
      {...props}
    >
      <use href={`#ill-${name}`} />
    </svg>
  );
}
