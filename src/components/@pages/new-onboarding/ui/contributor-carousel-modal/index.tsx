import Popup from 'components/@popups/components/Popup/Popup';
import React from 'react';
import { ContributorScreens } from '../contributor-screens';
import { OnboardingCarousel } from '../onboarding-carousel';
import css from './contributor-carousel-modal.module.scss';
import DiscordConnectButton from 'pages/onboarding/DiscordConnectButton';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { SurveyModal } from '../survey-modal';

interface ContributorCarouselModalProps {
    onClose?: () => void;
}

export const ContributorCarouselModal: React.FC<ContributorCarouselModalProps> = ({onClose}) => {
    const surveyPopup = usePopup();

    return (
        <>
            <Popup className={css.root}>
                <h2 className={css.title}>What all can you do?</h2>

                <p className={css.text}>
                    You will never have to switch tabs<br/>anything DAO, it’s Samudai{' '}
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
                    <button
                        className={css.controls_disBtn}
                        onClick={() => {
                            surveyPopup.open();
                        }}
                    >
                        <span>I don't feel like</span>
                    </button>

                    <DiscordConnectButton isTrialComplete />
                </div>
            </Popup>
            <PopupBox active={surveyPopup.active} onClose={surveyPopup.close}>
                <SurveyModal type='contributor' onClose={surveyPopup.close} callback={onClose} />
            </PopupBox>
        </>
    );
}