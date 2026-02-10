const Mark = () => {
  return (
    <>
      <div className="flex ml-6 hover:cursor-pointer">
        <svg
          width="70"
          height="70"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="AI Resume Logo Without Paper"
        >
          <defs>
            <linearGradient id="techGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3a82f7" />
              <stop offset="100%" stopColor="#1a3fae" />
            </linearGradient>
            <filter
              id="glow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
              colorInterpolationFilters="sRGB"
            >
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="2"
                floodColor="#3a82f7"
                floodOpacity="0.7"
              />
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="4"
                floodColor="#1a3fae"
                floodOpacity="0.5"
              />
            </filter>
          </defs>

          <circle
            cx="32"
            cy="20"
            r="10"
            fill="url(#techGradient)"
            filter="url(#glow)"
          />
          <circle cx="32" cy="20" r="7" fill="#e8f0fe" />

          <path
            d="M22 44 C22 38, 42 38, 42 44 C42 50, 22 50, 22 44 Z"
            fill="url(#techGradient)"
            filter="url(#glow)"
          />
          <path
            d="M25 44 C25 40, 39 40, 39 44 C39 48, 25 48, 25 44 Z"
            fill="#e8f0fe"
          />

          <circle cx="18" cy="14" r="2" fill="#3a82f7" filter="url(#glow)" />
          <circle cx="46" cy="14" r="2" fill="#3a82f7" filter="url(#glow)" />
          <circle cx="32" cy="8" r="2" fill="#3a82f7" filter="url(#glow)" />

          <line
            x1="18"
            y1="14"
            x2="25"
            y2="18"
            stroke="#3a82f7"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#glow)"
          />
          <line
            x1="46"
            y1="14"
            x2="39"
            y2="18"
            stroke="#3a82f7"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#glow)"
          />
          <line
            x1="32"
            y1="8"
            x2="32"
            y2="12"
            stroke="#3a82f7"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#glow)"
          />
        </svg>

        <div
        className="text-[30px] mt-2 ml-2 font-bold text-blue-400"
        >
          Jobhook
        </div>
      </div>
    </>
  );
};

export default Mark;
