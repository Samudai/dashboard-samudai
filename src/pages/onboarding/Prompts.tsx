import { selectTrialDashboard } from 'store/features/Onboarding/slice';
import { useCompleteTrialDashboardMutation } from 'store/services/Login/login';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import {
    ConnectDiscordModal,
    ContributorCarouselModal,
    DaoCarouselModal,
} from 'components/@pages/new-onboarding';
import { getMemberId } from 'utils/utils';
import OnboardingPopup from './OnboardingPopup';
import TriviaNotification from './TriviaNotification';
import { useEffect } from 'react';
import { changeTutorialStep } from 'store/features/common/slice';

const Prompt = () => {
    const daoTutorial = localStorage.getItem('daoTutorial');
    const contributorTutorial = localStorage.getItem('contributorTutorial');
    const memberType = localStorage.getItem('account_type');
    const dispatch = useTypedDispatch();

    const trial_dashboard = useTypedSelector(selectTrialDashboard);
    const [completeTrial] = useCompleteTrialDashboardMutation();

    useEffect(() => {
        if (daoTutorial === 'true') {
            setTimeout(() => {
                dispatch(changeTutorialStep({ step: 11 }));
                localStorage.removeItem('daoTutorial');
            }, 5000);
        }
    }, [daoTutorial]);

    useEffect(() => {
        if (contributorTutorial === 'true') {
            setTimeout(() => {
                dispatch(changeTutorialStep({ step: 1 }));
                localStorage.removeItem('contributorTutorial');
            }, 5000);
        }
    }, [contributorTutorial]);

    if (!trial_dashboard) return null;

    const updateTrialDashboard = () => {
        completeTrial({
            linkId: getMemberId(),
            stepId: 'TRIAL_DASHBOARD',
        }).catch((err) => console.log(err));
    };

    return (
        <>
            <OnboardingPopup timestamp={60} Component={ConnectDiscordModal} skippable />
            {memberType === 'contributor' ? (
                <OnboardingPopup
                    timestamp={180}
                    Component={ContributorCarouselModal}
                    callback={updateTrialDashboard}
                />
            ) : (
                <OnboardingPopup
                    timestamp={180}
                    Component={DaoCarouselModal}
                    callback={updateTrialDashboard}
                />
            )}
            <TriviaNotification />
        </>
    );
};

export default Prompt;
