import React from 'react';
import Popup from 'components/@popups/components/Popup/Popup';
import css from './dao-carousel-modal.module.scss';
import { OnboardingCarousel } from '../onboarding-carousel';
import { DaoScreens } from '../dao-screens';
import DiscordConnectButton from 'pages/onboarding/DiscordConnectButton';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { SurveyModal } from '../survey-modal';

interface DaoCarouselModalProps {
}

export const DaoCarouselModal: React.FC<DaoCarouselModalProps> = () => {
    const surveyPopup = usePopup();

    return (
        <>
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

                    <DiscordConnectButton />
                </div>
            </Popup>
            <PopupBox active={surveyPopup.active} onClose={surveyPopup.close}>
                <SurveyModal type='admin' onClose={surveyPopup.close} />
            </PopupBox>
        </>
    );
};
