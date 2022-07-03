import React from 'react';

const BlackCard = (props) => {
  return (
    <svg
      {...props}
      viewBox="0 0 252 163"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <g clipPath="url(#clip0_847_17833)">
        <rect width="252" height="163" rx="25" fill="#2B2E31" />
        <rect
          opacity="0.5"
          x="260.148"
          y="6.96289"
          width="75"
          height="206.742"
          transform="rotate(35.1915 260.148 6.96289)"
          fill="url(#paint0_linear_847_17833)"
        />
        <rect
          opacity="0.5"
          x="-29.8813"
          y="16.8318"
          width="136.836"
          height="206.742"
          transform="rotate(-53.3262 -29.8813 16.8318)"
          fill="url(#paint1_linear_847_17833)"
        />
      </g>
      <defs>
        <linearGradient
          id="paint0_linear_847_17833"
          x1="297.648"
          y1="6.96289"
          x2="297.648"
          y2="213.705"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E6CCFF" />
          <stop offset="1" stopColor="#2B2E31" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_847_17833"
          x1="38.5368"
          y1="16.8318"
          x2="38.5368"
          y2="223.574"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E6CCFF" />
          <stop offset="1" stopColor="#2B2E31" stop-opacity="0" />
        </linearGradient>
        <clipPath id="clip0_847_17833">
          <rect width="252" height="163" rx="25" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default BlackCard;
