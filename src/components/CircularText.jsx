import React from "react";

const CircularText = () => {
  const text = "Discover Your Dream Property ✨";

  return (
    <div className="relative w-36 h-36 flex items-center justify-center">
      <svg
        width="144"
        height="144"
        viewBox="0 0 144 144"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          id="circlePath"
          cx="72"
          cy="72"
          r="60"
          fill="none"
          stroke="transparent"
        />
        <text
          fill="white"
          fontSize="11"
          letterSpacing="0.15em"
          fontFamily="Arial, sans-serif"
        >
          <textPath
            href="#circlePath"
            startOffset="25%"
            method="align"
            spacing="auto"
          >
            {text}
          </textPath>
        </text>
      </svg>

      {/* Center Circle with arrow */}
      <div className="absolute flex items-center justify-center w-14 h-14 rounded-full bg-black border border-gray-700 cursor-pointer hover:bg-gray-800 transition">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17l10-10M7 7h10v10" />
        </svg>
      </div>
    </div>
  );
};

export default CircularText;
