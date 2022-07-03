import React from 'react';

const Card_1 = (props) => {
  return (
    <svg
      {...props}
      viewBox="0 0 252 163"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <g clipPath="url(#clip0_455_7596)">
        <rect width="252" height="163" rx="25" fill="url(#paint0_linear_455_7596)" />
        <g filter="url(#filter0_f_455_7596)">
          <circle cx="31.5" cy="16.5" r="58.5" fill="#FFF73F" fillOpacity="0.8" />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_f_455_7596"
          x="-147"
          y="-162"
          width="357"
          height="357"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="60" result="effect1_foregroundBlur_455_7596" />
        </filter>
        <linearGradient
          id="paint0_linear_455_7596"
          x1="0"
          y1="0"
          x2="76.9022"
          y2="226.061"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#64F6ED" />
          <stop offset="1" stopColor="#CDFD66" />
        </linearGradient>
        <clipPath id="clip0_455_7596">
          <rect width="252" height="163" rx="25" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Card_1;
