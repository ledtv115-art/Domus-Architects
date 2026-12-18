import Link from "next/link";

interface BrandMarkProps {
  tone?: "light" | "dark";
  href?: string;
  onClick?: () => void;
}

export function BrandMark({
  tone = "dark",
  href = "/",
  onClick,
}: BrandMarkProps) {
  const isLight = tone === "light";
  const textColor = isLight ? "text-[#FAF9F6]" : "text-[#292A27]";
  const strokeColor = isLight ? "#FAF9F6" : "#292A27";
  const accentColor = "#B6A48D";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-3.5 focus:outline-none ${textColor}`}
      aria-label="DOMUS ARCHITECTS Home"
    >
      {/* Minimal custom geometric D architectural monogram */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      >
        <path
          d="M6 5H17C24.1797 5 30 10.8203 30 18C30 25.1797 24.1797 31 17 31H6V5Z"
          stroke={strokeColor}
          strokeWidth="1.35"
        />
        <line
          x1="12"
          y1="5"
          x2="12"
          y2="31"
          stroke={accentColor}
          strokeWidth="1.2"
        />
        <path
          d="M12 11.5H17C20.5899 11.5 23.5 14.4101 23.5 18C23.5 21.5899 20.5899 24.5 17 24.5H12"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-ui-label text-[12px] sm:text-[13px] font-medium tracking-[0.28em] uppercase">
          DOMUS ARCHITECTS
        </span>
        <span
          className={`font-ui-label mt-1 text-[9px] tracking-[0.24em] uppercase transition-colors duration-300 ${
            isLight ? "text-[#D8D0C4]" : "text-[#77736B]"
          }`}
        >
          Interior Architecture
        </span>
      </span>
    </Link>
  );
}
