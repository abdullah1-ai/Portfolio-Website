import { cn } from "@/lib/utils";

const DEFAULT_COLORS = [
  "oklch(0.62 0.21 259)",
  "oklch(0.6 0.24 300)",
  "oklch(0.66 0.24 354)",
];

/** The colours, then back again: the gradient's end meets its start. */
const gradientOf = (colors) =>
  `linear-gradient(90deg, ${[...colors, ...colors.slice(0, -1).reverse()].join(", ")})`;

/** The gradient over twice the text's width, clipped to its letters. */
const FILL =
  "bg-(image:--gradient-text-gradient) bg-clip-text bg-size-[200%_100%] text-transparent motion-reduce:animate-none [&:dir(rtl)]:[animation-direction:reverse] forced-colors:bg-none forced-colors:text-[CanvasText]";

/**
 * Text filled with a gradient that keeps flowing through its letters, for a
 * word or a headline that should catch the eye. The gradient is twice the
 * text's width and the `gradient-text` keyframes slide it one width, so the
 * loop is seamless; an optional glow is a blurred copy behind. CSS only;
 * with reduced motion the gradient holds still.
 *
 * @cssvar --gradient-text-duration One pass of the gradient (`3s`).
 */
export const GradientText = (props) => {
  const {
    animate = true,
    colors = DEFAULT_COLORS,
    duration,
    glow = false,
    text,
    className,
    ...rest
  } = props;
  const vars = {
    "--gradient-text-duration":
      duration === undefined ? undefined : `${duration}ms`,

    "--gradient-text-gradient": gradientOf(colors)
  };
  return (
    <span
      className={cn("relative inline-block", className)}
      data-slot="gradient-text"
      {...rest}
    >
      {glow ? (
        <span
          aria-hidden="true"
          className={cn(
            FILL,
            "pointer-events-none absolute inset-0 select-none opacity-60 blur-[0.35em]",
            animate && "animate-gradient-text"
          )}
          data-slot="gradient-text-glow"
          dir="auto"
          style={vars}
        >
          {text}
        </span>
      ) : null}
      <span
        className={cn(FILL, "relative", animate && "animate-gradient-text")}
        dir="auto"
        style={vars}
      >
        {text}
      </span>
    </span>
  );
};
