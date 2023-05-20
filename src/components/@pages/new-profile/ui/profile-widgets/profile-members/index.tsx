import css from './profile-member.module.scss';
import Button from 'ui/@buttons/Button/Button';
import { useFetchProfileDaos } from 'components/@pages/new-profile/lib/hooks';
import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';

export const ProfileMembers = () => {
    const { memberRequests, connections } = useFetchProfileDaos();

    return (
        <div className={css.rate}>
            <div className={css.rate_display}>
                <p className={css.rate_text}>Connections</p>
                <ProjectsMember
                    values={connections?.connections || []}
                />
            </div>
            <div className={css.rate_button}>
                <Button
                    color="orange-outlined"
                    // onClick={() => {}}
                >
                    <span>{`Pending Requests (${memberRequests.length})`}</span>
                </Button>
            </div>
        </div>
    );
};
