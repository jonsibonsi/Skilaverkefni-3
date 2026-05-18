// --- ↓↓ Gerði þetta ekki, fann á reddit + css ið fyrir þetta ↓↓ ---

function DotPattern() {
  const cols = [50, 150, 250, 350, 450];
  const rows = [30, 165, 300, 435, 570];

  return (
    <svg
      viewBox="0 0 500 600"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      className="dot-pattern-svg"
    >
      {cols.map((cx, colIndex) =>
        rows.map((cy, rowIndex) => (
          <circle
            key={`${colIndex}-${rowIndex}`}
            cx={cx}
            cy={cy}
            r="8"
            fill="#15F5BA"
            className="dot-circle"
            style={{
              animationDelay: `${(colIndex + rowIndex) * 0.15}s`,
            }}
          />
        )),
      )}
    </svg>
  );
}
export default DotPattern;
