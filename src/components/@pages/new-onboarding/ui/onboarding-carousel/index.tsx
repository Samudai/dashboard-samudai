import React, { useEffect, useState } from 'react';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import clsx from 'clsx';
import Sprite from 'components/sprite';
import css from './onboarding-carousel.module.scss';

interface OnboardingCarouselProps {
    items: React.ReactNode[];
}

export const OnboardingCarousel: React.FC<OnboardingCarouselProps> = ({ items }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const onClickPrev = () => {
        if (activeIndex > 0) {
            setActiveIndex(activeIndex - 1);
        }
    };

    const onClickNext = () => {
        if (activeIndex < items.length - 1) {
            setActiveIndex(activeIndex + 1);
        }
    };

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         onClickNext();
    //     }, 2000);

    //     return () => {
    //         clearInterval(interval);
    //     };
    // }, []);

    if (items.length === 0) return null;

    const activeNode = items[activeIndex];

    return (
        <div className={css.root} data-analytics-parent="onboarding_carousel">
            <div className={css.carousel}>
                <SwitchTransition>
                    <CSSTransition
                        timeout={400}
                        classNames={css}
                        key={activeIndex}
                        mountOnEnter
                        unmountOnExit
                        in
                    >
                        {activeNode}
                    </CSSTransition>
                </SwitchTransition>
            </div>

            <div className={css.controls}>
                <button
                    className={css.controls_prevBtn}
                    onClick={onClickPrev}
                    disabled={activeIndex === 0}
                    data-analytics-click="left_arrow_button"
                >
                    <Sprite
                        style={{ transform: 'scaleX(-1)' }}
                        url="/img/sprite.svg#arrow-right-long"
                    />
                </button>

                <ul className={css.bullets}>
                    {items.map((_, index) => (
                        <li
                            className={clsx(
                                css.bullets_item,
                                index === activeIndex && css.bullets_itemActive
                            )}
                            // onClick={() => setActiveIndex(index)}
                            key={index}
                        />
                    ))}
                </ul>

                <button
                    className={css.controls_nextBtn}
                    onClick={onClickNext}
                    disabled={activeIndex === items.length - 1}
                    data-analytics-click="right_arrow_button"
                >
                    <Sprite url="/img/sprite.svg#arrow-right-long" />
                </button>
            </div>
        </div>
    );
};
