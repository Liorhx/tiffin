export default function SteamOverlay({
  intensity = "normal",
}: {
  intensity?: "subtle" | "normal";
}) {
  const opacityClass = intensity === "subtle" ? "opacity-60" : "opacity-85";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-1/3 top-0 overflow-hidden ${opacityClass}`}
    >
      {/* Rising wispy steam paths */}
      <svg
        viewBox="0 0 120 160"
        className="animate-steam-1 absolute bottom-2 left-[20%] h-28 w-14 text-white/65 blur-[2px]"
        fill="none"
      >
        <path
          d="M55 150 C35 120, 75 95, 50 65 C30 40, 68 18, 52 2"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 120 160"
        className="animate-steam-2 absolute bottom-4 left-[48%] h-32 w-16 text-white/60 blur-[2.5px]"
        fill="none"
      >
        <path
          d="M60 154 C80 122, 38 92, 62 60 C82 35, 44 18, 60 2"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 120 160"
        className="animate-steam-3 absolute bottom-2 right-[18%] h-28 w-14 text-white/55 blur-[2px]"
        fill="none"
      >
        <path
          d="M58 150 C42 118, 76 92, 54 60 C38 35, 70 16, 56 4"
          stroke="currentColor"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
