import React from 'react';
import Popup from 'components/@popups/components/Popup/Popup';
import css from './dao-carousel-modal.module.scss';
import { OnboardingCarousel } from '../onboarding-carousel';
import { DaoScreens } from '../dao-screens';

interface DaoCarouselModalProps {
}

export const DaoCarouselModal: React.FC<DaoCarouselModalProps> = () => {
    return (
        <Popup className={css.root}>
            <h2 className={css.title}>What all can you do?</h2>

            <p className={css.text}>
                You will be the happiest<br/>DAO Admin on Earth{' '}
                <img src="/img/icons/handlove.png" alt="handlove" />
            </p>

            <div className={css.carousel}>
                <OnboardingCarousel 
                    items={[
                        <DaoScreens screen={0} />,
                        <DaoScreens screen={1} />,
                        <DaoScreens screen={2} />,
                        <DaoScreens screen={3} />,
                        <DaoScreens screen={4} />,
                        <DaoScreens screen={5} />,
                    ]}
                />
            </div>

            <div className={css.controls}>
                <button className={css.controls_disBtn}>
                    <span>I don’t feel like</span>
                </button>

                <button className={css.controls_connectBtn}>
                    <span>Connect Discord</span>
                </button>
            </div>
        </Popup>
    );
};
