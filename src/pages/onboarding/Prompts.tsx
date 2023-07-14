import { selectTrialDashboard } from 'store/features/Onboarding/slice';
import { useCompleteTrialDashboardMutation } from 'store/services/Login/login';
import { useTypedSelector } from 'hooks/useStore';
import {
    ConnectDiscordModal,
    ContributorCarouselModal,
    DaoCarouselModal,
} from 'components/@pages/new-onboarding';
import { getMemberId } from 'utils/utils';
import OnboardingPopup from './OnboardingPopup';
import TriviaNotification from './TriviaNotification';

const Prompt = () => {
    const memberType = localStorage.getItem('account_type');
    const trial_dashboard = useTypedSelector(selectTrialDashboard);
    const [completeTrial] = useCompleteTrialDashboardMutation();

    // if (!trial_dashboard) return null;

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
