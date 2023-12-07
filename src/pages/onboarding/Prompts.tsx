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
import { useCallback, useEffect } from 'react';
import { changeTutorialStep } from 'store/features/common/slice';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import EmailPopup from './popup/EmailPopup';
import { useGetEmailQuery } from 'store/services/userProfile/userProfile';
import Invite from 'components/UserProfile/InvitePopUp';
import { useProfile } from 'components/@pages/new-profile';
import SharePopUp from 'components/UserProfile/InviteMembersPopUp';

const Prompt = () => {
    const daoTutorial = localStorage.getItem('daoTutorial');
    const contributorTutorial = localStorage.getItem('contributorTutorial');
    const memberType = localStorage.getItem('account_type');
    const dispatch = useTypedDispatch();
    const emailPopup = usePopup();
    const contributorInviteModal = usePopup();
    const daoInviteModal = usePopup();
    const memberId = getMemberId();

    const { userData } = useProfile();
    const trial_dashboard = useTypedSelector(selectTrialDashboard);
    const [completeTrial] = useCompleteTrialDashboardMutation();
    const { data } = useGetEmailQuery(memberId, { skip: !memberId });

    const handleInviteModal = useCallback(() => {
        if (memberType === 'contributor') {
            contributorInviteModal.open();
        } else {
            daoInviteModal.open();
        }
    }, [memberType]);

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

    useEffect(() => {
        if (data && !data.email_updated) {
            emailPopup.open();
        }
    }, [data]);

    return (
        <>
            <PopupBox active={emailPopup.active} onClose={emailPopup.close}>
                <EmailPopup onClose={emailPopup.close} callback={handleInviteModal} />
            </PopupBox>
            <PopupBox
                active={contributorInviteModal.active}
                onClose={contributorInviteModal.toggle}
            >
                <Invite
                    code={userData?.member?.invite_code || null}
                    count={userData?.member?.invite_count || 0}
                    onClose={contributorInviteModal.close}
                />
            </PopupBox>
            <PopupBox active={daoInviteModal.active} onClose={daoInviteModal.toggle}>
                <SharePopUp onClose={daoInviteModal.close} />
            </PopupBox>
        </>
    );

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
