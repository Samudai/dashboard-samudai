import Popup from 'components/@popups/components/Popup/Popup';
import React from 'react';
import { ContributorScreens } from '../contributor-screens';
import { OnboardingCarousel } from '../onboarding-carousel';
import css from './contributor-carousel-modal.module.scss';

interface ContributorCarouselModalProps {

}

export const ContributorCarouselModal: React.FC<ContributorCarouselModalProps> = (props) => {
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
                        <ContributorScreens screen={0} />,
                        <ContributorScreens screen={1} />,
                        <ContributorScreens screen={2} />,
                        <ContributorScreens screen={3} />,
                    ]}
                />
            </div>

            <div className={css.controls}>
                <button className={css.controls_disBtn}>
                    <span>Skip</span>
                </button>

                <button className={css.controls_connectBtn}>
                    <span>Connect Discord</span>
                </button>
            </div>
        </Popup>
    );
}