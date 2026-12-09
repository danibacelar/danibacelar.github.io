export default function WaveDivider({
  fill,
  position,
}: {
  fill: string;
  position: "top" | "bottom";
}) {
  return (
    <svg
      className="wave-divider"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={position === "bottom" ? { transform: "scaleY(-1)" } : undefined}
    >
      <path d="M0,60 H1440 C1080,0 360,0 0,60 Z" fill={fill} />
    </svg>
  );
}
