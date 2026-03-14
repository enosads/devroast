import { twMerge } from "tailwind-merge";

type ScoreRingProps = {
  score: number;
  className?: string;
};

export function ScoreRing({ score, className }: ScoreRingProps) {
  const size = 180;
  const strokeWidth = 4;
  const percentage = score / 10;
  const degrees = percentage * 360;

  // Conic gradient: green at start → amber at end of arc, then transparent
  // Starts from top (12 o'clock)
  const conicGradient = `conic-gradient(from 0deg, var(--color-border-focus) 0deg, var(--color-amber) ${degrees}deg, transparent ${degrees}deg)`;

  // Mask: ring shape (outer circle minus inner circle)
  const innerRadius = size / 2 - strokeWidth;
  const outerRadius = size / 2;
  const mask = `radial-gradient(circle, transparent ${innerRadius}px, black ${innerRadius}px, black ${outerRadius}px, transparent ${outerRadius}px)`;

  return (
    <div
      className={twMerge(
        "relative inline-flex items-center justify-center",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {/* Background ring */}
      <div
        className="absolute inset-0 rounded-full border-border-primary"
        style={{
          border: `${strokeWidth}px solid var(--color-border-primary)`,
        }}
      />

      {/* Gradient arc */}
      <div
        className="absolute inset-0"
        style={{
          background: conicGradient,
          mask: mask,
          WebkitMask: mask,
        }}
      />

      {/* Center label */}
      <div className="flex flex-col items-center justify-center gap-0.5">
        <span className="text-text-primary font-mono text-5xl font-bold leading-none">
          {score}
        </span>
        <span className="text-text-tertiary font-mono text-base font-normal leading-none">
          /10
        </span>
      </div>
    </div>
  );
}
