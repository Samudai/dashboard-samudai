import React from 'react';
import cn from 'classnames';
import Star from '@ui/SVG/Star';
import colors from '@/constants/color.json';
import './Rating.scss';

const Rating = ({ color = colors.darkGray, rate = 0, className, ...props }) => {
  const countFilled = Math.max(0, Math.min(5, Math.floor(rate)));

  return (
    <div {...props} className={cn('rating', className)}>
      {Array.from({ length: 5 })
        .map((_, idx) => idx + 1)
        .map((idx) => (
          <Star key={idx} className="rating__star" color={countFilled >= idx ? color : colors.darkGray} />
        ))}
    </div>
  );
};

export default Rating;
