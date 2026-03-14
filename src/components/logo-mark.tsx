export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-[1.5rem] border border-[#d2b276]/35 bg-[#0d1622] shadow-[0_18px_40px_rgba(8,15,28,0.22)] ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-[6px] rounded-[1.18rem] border border-[#e8dcc0]/14" />
      <svg viewBox="0 0 84 84" className="relative z-10 h-full w-full">
        <rect x="8" y="8" width="68" height="68" rx="22" fill="#0D1622" />
        <rect x="12.5" y="12.5" width="59" height="59" rx="18" stroke="#D2B276" strokeOpacity="0.8" />
        <path d="M60 19.5H66.5V26" stroke="#D2B276" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text
          x="42"
          y="43"
          textAnchor="middle"
          fill="#D2B276"
          fontFamily="Georgia, Times New Roman, serif"
          fontSize="19"
          fontWeight="700"
          letterSpacing="1.8"
        >
          APB
        </text>
        <path
          d="M24 55.5C29.2 52.3 35.1 50.7 42 50.7C48.9 50.7 54.8 52.3 60 55.5"
          stroke="#E8DCC0"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M27 60.5C31.3 58.1 36.2 56.8 42 56.8C47.8 56.8 52.7 58.1 57 60.5"
          stroke="#8D95A3"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
