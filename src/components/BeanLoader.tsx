interface BeanLoaderProps {
  /** Text under the bean. Pass "" to hide it. */
  label?: string;
  /** Bean height in px. */
  size?: number;
  /** Fill the viewport (route loading) instead of rendering inline. */
  fullScreen?: boolean;
  className?: string;
}

/** A single roasting coffee bean — tumbles and deepens in colour while loading. */
export const BeanIcon = ({ size = 48 }: { size?: number }) => (
  <svg
    className="bean-loader__bean"
    width={size * 0.72}
    height={size}
    viewBox="0 0 36 50"
    aria-hidden="true"
  >
    <ellipse cx="18" cy="25" rx="16" ry="23" className="bean-loader__body" />
    <path
      d="M18 3 C 9 14, 27 22, 18 32 C 13 38, 18 44, 18 47"
      fill="none"
      strokeWidth="2.6"
      strokeLinecap="round"
      className="bean-loader__crease"
    />
  </svg>
);

const BeanLoader = ({ label = "Roasting…", size = 48, fullScreen = false, className = "" }: BeanLoaderProps) => (
  <div
    role="status"
    aria-live="polite"
    className={`bean-loader ${fullScreen ? "bean-loader--full" : ""} ${className}`}
  >
    <div className="bean-loader__track">
      <BeanIcon size={size} />
      <span className="bean-loader__shadow" />
    </div>
    {label ? <span className="bean-loader__label">{label}</span> : <span className="sr-only">Loading</span>}
  </div>
);

export default BeanLoader;
