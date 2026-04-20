"use client"

interface BambooDecorationProps {
  position: "top-left" | "bottom-right" | "top-right" | "bottom-left"
  opacity?: number
}

export function BambooDecoration({ position, opacity = 0.08 }: BambooDecorationProps) {
  const positionClasses = {
    "top-left": "top-0 left-0",
    "bottom-right": "bottom-0 right-0 rotate-180",
    "top-right": "top-0 right-0 -scale-x-100",
    "bottom-left": "bottom-0 left-0 scale-x-100 rotate-180",
  }

  const animationClass = {
    "top-left": "animate-bamboo-1",
    "bottom-right": "animate-bamboo-2",
    "top-right": "animate-bamboo-3",
    "bottom-left": "animate-bamboo-1",
  }

  return (
    <div
      className={`absolute ${positionClasses[position]} w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 pointer-events-none ${animationClass[position]}`}
      style={{ opacity }}
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Bamboo stalk 1 */}
        <path
          d="M80 400 L80 250 Q80 240 85 235 L85 180 Q85 170 80 165 L80 100 Q80 90 85 85 L85 20"
          stroke="#A3B18A"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Bamboo nodes */}
        <ellipse cx="82" cy="250" rx="12" ry="4" fill="#A3B18A" />
        <ellipse cx="82" cy="180" rx="12" ry="4" fill="#A3B18A" />
        <ellipse cx="82" cy="100" rx="12" ry="4" fill="#A3B18A" />

        {/* Bamboo stalk 2 */}
        <path
          d="M140 400 L140 280 Q140 270 145 265 L145 200 Q145 190 140 185 L140 120"
          stroke="#6F8F72"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="142" cy="280" rx="10" ry="3" fill="#6F8F72" />
        <ellipse cx="142" cy="200" rx="10" ry="3" fill="#6F8F72" />

        {/* Bamboo leaves cluster 1 */}
        <g className="animate-bamboo-1" style={{ transformOrigin: '80px 100px' }}>
          <path
            d="M85 100 Q120 80 140 60 Q115 85 85 100"
            fill="#A3B18A"
          />
          <path
            d="M85 95 Q130 70 160 50 Q120 75 85 95"
            fill="#6F8F72"
          />
          <path
            d="M80 105 Q50 85 30 55 Q55 80 80 105"
            fill="#A3B18A"
          />
        </g>

        {/* Bamboo leaves cluster 2 */}
        <g className="animate-bamboo-2" style={{ transformOrigin: '82px 180px' }}>
          <path
            d="M85 180 Q130 160 170 150 Q125 165 85 180"
            fill="#6F8F72"
          />
          <path
            d="M80 175 Q45 155 20 130 Q50 155 80 175"
            fill="#A3B18A"
          />
          <path
            d="M85 185 Q120 195 150 220 Q115 200 85 185"
            fill="#DAD7CD"
          />
        </g>

        {/* Bamboo leaves cluster 3 */}
        <g className="animate-bamboo-3" style={{ transformOrigin: '142px 200px' }}>
          <path
            d="M145 200 Q180 175 220 165 Q175 180 145 200"
            fill="#A3B18A"
          />
          <path
            d="M140 195 Q100 170 70 145 Q105 170 140 195"
            fill="#6F8F72"
          />
        </g>

        {/* Additional decorative leaves */}
        <path
          d="M60 300 Q30 280 10 250 Q35 275 60 300"
          fill="#DAD7CD"
          className="animate-bamboo-2"
        />
        <path
          d="M100 320 Q140 295 180 285 Q135 300 100 320"
          fill="#A3B18A"
          className="animate-bamboo-1"
        />
        
        {/* Soft gradient overlay for depth */}
        <defs>
          <radialGradient id="fadeGradient" cx="0" cy="0" r="1">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="100%" stopColor="white" stopOpacity="0.5" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  )
}
