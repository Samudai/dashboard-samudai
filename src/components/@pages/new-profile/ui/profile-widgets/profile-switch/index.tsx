import { BlockTitleSkeleton } from '../../profile-skeleton';
import { useUpdateOpenForOpportunityMutation } from 'store/services/userProfile/userProfile';
import { useProfile } from 'components/@pages/new-profile/providers';
import Switch from 'ui/Switch/Switch';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import css from './profile-switch.module.scss';
import { selectTrialDashboard } from 'store/features/Onboarding/slice';
import { ConnectDiscordModal } from 'components/@pages/new-onboarding';
import { useTypedSelector } from 'hooks/useStore';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';

export const ProfileSwitch = () => {
    const { userData, loading, updateData } = useProfile();
    const [updateOpenForOpportunity] = useUpdateOpenForOpportunityMutation();

    const memberId = getMemberId();
    const discordModal = usePopup();
    const trialDashboard = useTypedSelector(selectTrialDashboard);

    const handleUpdate = async () => {
        if (!userData) return;

        const oldData = { ...userData };
        const newData = {
            ...userData,
            member: {
                ...userData.member,
                open_for_opportunity: !userData.member.open_for_opportunity,
            },
        };

        updateData(newData);

        await updateOpenForOpportunity({
            member_id: memberId,
            open_for_opportunity: !userData.member.open_for_opportunity,
        })
            .unwrap()
            .catch((err) => {
                toast('Failure', 3000, 'Failed to update Open for Jobs', '')();
                updateData(oldData);
            });
    };

    if (loading || !userData) {
        return <BlockTitleSkeleton />;
    }

    const memberData = userData.member;

    return (
        <div className={css.openJobs}>
            <p className={css.openJobs_title}>Open for Jobs</p>
            <Switch
                active={memberData.open_for_opportunity}
                className={css.openJobs_switch}
                data-analytics-click="open_for_jobs_toggle"
                onClick={() => (trialDashboard ? discordModal.open() : handleUpdate())}
            />
            <PopupBox active={discordModal.active} onClose={discordModal.toggle}>
                <ConnectDiscordModal onClose={discordModal.close} />
            </PopupBox>
        </div>
    );
};
