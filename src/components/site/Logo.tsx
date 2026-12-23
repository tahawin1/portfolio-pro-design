/**
 * MedStudio mark: an "M" whose centre vertex is a vector anchor point,
 * inside a rounded frame (the studio sign). Uses currentColor so it follows the theme.
 */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="42" height="42" rx="12" />
      <path d="M14 34V14l10 13 10-13v20" />
      <circle cx="24" cy="27" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Logo officiel MedStudio (plume + pinceau). tone="dark" : version bleu marine, pour fonds clairs ; "light" : version claire, pour fonds sombres. */
export function Logo({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <img
      src={tone === "light" ? "/logo-medstudio-light.png" : "/logo-medstudio-navy.png"}
      alt="MedStudio – Graphic design"
      width={900}
      height={255}
      className={`block h-11 w-auto sm:h-12 ${className}`}
    />
  );
}
