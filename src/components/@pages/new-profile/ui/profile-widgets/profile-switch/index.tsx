import { BlockTitleSkeleton } from '../../profile-skeleton';
import { useProfile } from 'components/@pages/new-profile/providers';
import css from './profile-switch.module.scss';
import Switch from 'ui/Switch/Switch';
import { useUpdateOpenForOpportunityMutation } from 'store/services/userProfile/userProfile';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';

export const ProfileSwitch = () => {
    const { userData, loading, updateData } = useProfile();
    const [updateOpenForOpportunity] = useUpdateOpenForOpportunityMutation();

    const memberId = getMemberId();

    const handleUpdate = async () => {
        if (!userData) return;

        const oldData = {...userData};
        const newData = {
            ...userData,
            member: {
              ...userData.member,
              open_for_opportunity: !userData.member.open_for_opportunity
            }
        }

        updateData(newData);

        await updateOpenForOpportunity({
          member_id: memberId,
          open_for_opportunity: !userData.member.open_for_opportunity
        })
            .unwrap()
            .catch((err) => {
                toast('Failure', 3000, 'Failed to update Open for Jobs', '')();
                updateData(oldData);
            })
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
              onClick={handleUpdate}
            />
        </div>
    );
};
