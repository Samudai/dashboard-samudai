import Sprite from 'components/sprite';
import React from 'react';
import css from './onboarding-layout.module.scss';

interface OnboardingLayoutProps {
    progress?: number;
    children?: React.ReactNode;
}

export const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({
    progress,
    children,
}) => {
    return (
        <div className={css.root} data-analytics-page="onboarding">
            <div className={css.wrapper}>
                <div className={css.logos}>
                    <img src="/img/graphic.png" alt="logo" />
                </div>

                <a className={css.home_link} href="/" target="_blank">
                    <img src={require('images/logo.png')} alt="logo" />

                    <Sprite url="/img/sprite.svg#samudai" />
                </a>

                <div 
                    className={css.content} 
                    data-analytics-parent="introduction"
                >
                    {children}
                </div>
            </div>

            <div className={css.progress}>
                <span 
                    className={css.progress_line} 
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}