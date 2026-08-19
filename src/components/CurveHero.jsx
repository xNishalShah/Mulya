export default function CurveHero() {
  const pathD = "M10,150 C60,145 90,60 140,50 C190,42 220,95 270,88 C320,82 350,40 400,38";
  const dots = [
    { x: 70, y: 88 },
    { x: 160, y: 70 },
    { x: 255, y: 96 },
    { x: 340, y: 52 },
  ];
  const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

  return (
    <div className="curve-stage">
      <div className="curve-stage-label">
        <span>Live curve fit — G-Sec, {today}</span>
        <span><i className="pulse-dot"></i>fitting</span>
      </div>
      <svg viewBox="0 0 410 170" width="100%" height="150">
        <line x1="10" y1="150" x2="400" y2="150" stroke="#26314A" strokeWidth="1" />
        <path className="curve-draw" d={pathD} fill="none" stroke="#D4A03C" strokeWidth="2" />
        <g className="curve-pts">
          {dots.map((d, i) => (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r="3.4"
              fill="#0B1220"
              stroke="#4FBDA3"
              strokeWidth="1.6"
              style={{ animationDelay: `${1.6 + i * 0.18}s` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
