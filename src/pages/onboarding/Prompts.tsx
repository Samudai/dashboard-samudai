import { ContributorCarouselModal, ConnectDiscordModal, DaoCarouselModal } from "components/@pages/new-onboarding";
import OnboardingPopup from "./OnboardingPopup";
import { useTypedSelector } from "hooks/useStore";
import { selectTrialDashboard } from "store/features/Onboarding/slice";
import { useCompleteTrialDashboardMutation } from "store/services/Login/login";
import { getMemberId } from "utils/utils";

const Prompt = () => {
  const memberType = localStorage.getItem('account_type');
  const trial_dashboard = useTypedSelector(selectTrialDashboard);
  const [completeTrial] = useCompleteTrialDashboardMutation();

  if (!trial_dashboard) return null;

  const updateTrialDashboard = () => {
    completeTrial({
      linkId: getMemberId(),
      stepId: 'TRIAL_DASHBOARD'
    }).catch((err) => console.log(err))
  }

  return (
    <>
      <OnboardingPopup timestamp={60} content={<ConnectDiscordModal />} skippable />
      {memberType === 'contributor' ? (
        <OnboardingPopup
          timestamp={180}
          content={<ContributorCarouselModal />}
          callback={updateTrialDashboard}
        />
      ) : (
        <OnboardingPopup
          timestamp={180}
          content={<DaoCarouselModal />}
          callback={updateTrialDashboard}
        />
      )}
    </>
  );
}

export default Prompt;