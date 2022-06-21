import React from 'react';

export const postsSvgIcons = {
  comments: 'messages',
  shared: 'shared',
  likes: 'likes',
};

const PostsSVG = ({ icon, ...props }) => {
  switch (icon) {
    case postsSvgIcons.comments:
      return (
        <svg viewBox="0 0 16 16" fill="none" {...props} xmlns="http://www.w3.org/2000/svg">
          <path
            d="M11.3333 12.2868H8.66666L5.69999 14.2601C5.25999 14.5535 4.66666 14.2402 4.66666 13.7068V12.2868C2.66666 12.2868 1.33333 10.9535 1.33333 8.95349V4.95345C1.33333 2.95345 2.66666 1.62012 4.66666 1.62012H11.3333C13.3333 1.62012 14.6667 2.95345 14.6667 4.95345V8.95349C14.6667 10.9535 13.3333 12.2868 11.3333 12.2868Z"
            className="svg-stroke"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case postsSvgIcons.shared:
      return (
        <svg viewBox="0 0 16 16" fill="none" {...props} xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12.5598 13.6133V4.3866C12.5598 3.27993 11.6665 2.3866 10.5598 2.3866H8.34651"
            className="svg-stroke"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.6665 11.5066L12.5599 13.6133L10.4532 11.5066"
            className="svg-stroke"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.43983 2.3866L3.43983 11.6133C3.43983 12.7199 4.33316 13.6133 5.43983 13.6133H7.65317"
            className="svg-stroke"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M1.33305 4.49414L3.4397 2.38747L5.54639 4.49414"
            className="svg-stroke"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case postsSvgIcons.likes:
      return (
        <svg viewBox="0 0 16 16" fill="none" {...props} xmlns="http://www.w3.org/2000/svg">
          <path
            d="M8.4135 13.8731C8.18683 13.9531 7.8135 13.9531 7.58683 13.8731C5.6535 13.2131 1.3335 10.4597 1.3335 5.79307C1.3335 3.73307 2.9935 2.06641 5.04016 2.06641C6.2535 2.06641 7.32683 2.65307 8.00016 3.55974C8.6735 2.65307 9.7535 2.06641 10.9602 2.06641C13.0068 2.06641 14.6668 3.73307 14.6668 5.79307C14.6668 10.4597 10.3468 13.2131 8.4135 13.8731Z"
            className="svg-stroke"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
  return null;
};

export default PostsSVG;
