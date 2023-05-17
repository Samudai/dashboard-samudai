import React from 'react';
import ProfileLayout from 'root/layouts/profile-layout';
import {
    ProfileBadges,
    ProfileEvents,
    ProfileFeatured,
    ProfilePrevDaos,
    ProfileProgress,
    ProfileProjects,
    ProfileRating,
    ProfileSkills,
    ProfileWorks,
    useProfile,
} from 'components/@pages/new-profile';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import Head from 'ui/head';
import css from './profile.module.scss';
import { getMemberId } from 'utils/utils';

const Profile: React.FC = () => {
    const { userData } = useProfile();

    const isMyProfile = userData?.member.member_id === getMemberId();

    return (
        <ProfileLayout
            className={css.contributor}
            head={
                <Head
                    breadcrumbs={[
                        { name: 'Profile' }, 
                        { name: isMyProfile ? 'Your Profile' : (userData?.member.username || "Loading...") }
                    ]}
                    breadcrumbsComp={
                        <button className={css.contributor_inviteBtn}>
                            <PersonAddIcon />
                            <span>Invite</span>
                        </button>
                    }
                />
            }
        >
            <ProfileProgress />

            <div className={css.row} data-mt>
                <div className={css.col}>
                    <div className={css.col_item}>
                        <ProfileSkills />
                    </div>

                    <div className={css.col_item}>
                        <ProfileWorks />
                    </div>
                </div>

                <div className={css.col}>
                    <div className={css.col_item}>
                        {/* <ProfileProjects /> */}
                        <ProfileFeatured />
                    </div>
                </div>
            </div>

            <div className={css.row} data-mt>
                <ProfileEvents />
            </div>

            <div className={css.row} data-mt>
                <ProfileRating />
            </div>

            <div className={css.row} data-mt>
                <ProfileBadges />
            </div>

            <div className={css.row} data-mt>
                <ProfilePrevDaos />
            </div>
        </ProfileLayout>
    );
};

export default Profile;
