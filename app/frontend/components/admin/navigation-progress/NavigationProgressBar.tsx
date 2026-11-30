import { type NavigationProgressState } from "./NavigationProgress.types";

export interface NavigationProgressBarProps extends NavigationProgressState {
  placement?: "viewport" | "container";
}

export default function NavigationProgressBar({
  visible,
  value,
  placement = "viewport",
}: NavigationProgressBarProps) {
  return (
    <div
      aria-hidden="true"
      data-progress={visible ? "visible" : "hidden"}
      className={`pointer-events-none inset-x-0 top-0 z-60 h-[3px] transition-opacity duration-200 ${placement === "viewport" ? "fixed" : "absolute"} ${visible ? "opacity-100" : "opacity-0"}`}
    >
      <div
        data-progress-fill=""
        className="h-full origin-left progress-bar-fill"
        style={{
          transform: `scaleX(${String(value)})`,
          transition: visible
            ? "transform 400ms cubic-bezier(0.2, 0.8, 0.2, 1)"
            : "none",
        }}
      />
    </div>
  );
}
