import clsx from 'clsx';
import Sprite from 'components/sprite';
import React from 'react';
import css from './stars.module.scss';

interface StarsProps {
    className?: string;
    size?: number;
    rate?: number;
    colorActive?: string;
    colorDefault?: string;
}

const starsArr = Array.from({ length: 5 }).map((_, id) => id + 1);

export const Stars: React.FC<StarsProps> = ({
    className,
    rate = 0,
    size = 15,
    colorActive = "#B2FFC3",
    colorDefault = "#52585E"
}) => {
    return (
        <div className={clsx(css.stars, className)}>
            {starsArr.map((index) => (
                <Sprite 
                    className={clsx(
                        css.stars_item,
                        rate >= index && css.stars_itemActive
                    )}
                    style={{
                        width: size,
                        height: size,
                        fill: rate >= index ? colorActive : colorDefault
                    }}
                    url="/img/sprite.svg#star"
                    key={index}
                />
            ))}
        </div>
    );
}