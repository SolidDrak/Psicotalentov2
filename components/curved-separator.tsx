"use client"

interface CurvedSeparatorProps {
  fromColor?: string
  toColor?: string
  flip?: boolean
}

export function CurvedSeparator({ 
  fromColor = "#F8F7F3", 
  toColor = "#F5F5F0",
  flip = false 
}: CurvedSeparatorProps) {
  return (
    <div 
      className="relative w-full h-16 sm:h-20 lg:h-24 -mt-px overflow-hidden"
      style={{ 
        backgroundColor: fromColor,
        transform: flip ? 'rotate(180deg)' : undefined,
      }}
    >
      <svg
        className="absolute bottom-0 w-full h-full"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,0 C240,100 480,100 720,50 C960,0 1200,0 1440,50 L1440,100 L0,100 Z"
          fill={toColor}
        />
      </svg>
    </div>
  )
}

export function WaveSeparator({ 
  fromColor = "#F8F7F3", 
  toColor = "#F5F5F0",
  flip = false 
}: CurvedSeparatorProps) {
  return (
    <div 
      className="relative w-full h-20 sm:h-28 lg:h-32 -mt-px overflow-hidden"
      style={{ 
        backgroundColor: fromColor,
        transform: flip ? 'rotate(180deg)' : undefined,
      }}
    >
      <svg
        className="absolute bottom-0 w-full h-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,60 C180,120 360,0 540,60 C720,120 900,0 1080,60 C1260,120 1440,60 1440,60 L1440,120 L0,120 Z"
          fill={toColor}
        />
      </svg>
    </div>
  )
}
