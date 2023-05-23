import css from './profile-member.module.scss';
import Button from 'ui/@buttons/Button/Button';
import { useFetchProfileDaos } from 'components/@pages/new-profile/lib/hooks';
import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import { useNavigate, useParams } from 'react-router-dom';

export const ProfileMembers = () => {
    const { memberRequests, connections } = useFetchProfileDaos();
    const {memberid} = useParams();
    const navigate = useNavigate();

    return (
        <div className={css.rate}>
            <div className={css.rate_display}>
                <p className={css.rate_text}>Connections</p>
                <ProjectsMember
                    values={connections}
                />
            </div>
            <div className={css.rate_button}>
                <Button
                    color="orange-outlined"
                    onClick={() => navigate(`/${memberid}/connections/requests`)}
                >
                    <span>{`Pending Requests (${memberRequests.length})`}</span>
                </Button>
            </div>
        </div>
    );
};
