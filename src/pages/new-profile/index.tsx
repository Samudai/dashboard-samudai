import React, { useMemo } from 'react';
import ProfileLayout from 'root/layouts/profile-layout';
import {
    ProfileBadges,
    ProfileConnections,
    ProfileEvents,
    ProfileFeatured,
    ProfilePrevDaos,
    ProfileProgress,
    ProfileProjects,
    ProfileRating,
    ProfileSkills,
    ProfileWorks,
    useProfile,
    withProfile,
} from 'components/@pages/new-profile';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import Head from 'ui/head';
import css from './profile.module.scss';
import { getMemberId } from 'utils/utils';

const Profile: React.FC = () => {
    const { userData, contributorProgress } = useProfile();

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
            <ProfileProgress
                progress={contributorProgress}
            />
            {!isMyProfile && (
                <>
                    <div className={css.row}>

                        <div className={css.col}>
                            <div className={css.col_item}>
                                <ProfileWorks />
                            </div>

                            <div className={css.col_item}>
                                <ProfileSkills />
                            </div>
                        </div>

                        <div className={css.col}>

                            <div className={css.col_item}>
                                <ProfileFeatured />
                            </div>

                        </div>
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
                </>
            )}
            
            {isMyProfile && (
                <>
                    {/* {true && <ProfileProgress />} */}

                     <div className={css.row} data-mt>

                        <div className={css.col}>
                            <div className={css.col_item}>
                                <ProfileWorks />
                            </div>

                            <div className={css.col_item}>
                                <ProfileSkills />
                            </div>
                            
                            <div className={css.col_item}>
                                <ProfileProjects />
                            </div>
                        </div>
                      
                        <div className={css.col}>
                            <div className={css.col_item}>
                                <ProfileFeatured />
                            </div>

                            <div className={css.col_item}>
                                <ProfileConnections />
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
                </>
            )}
        </ProfileLayout>
    );
};

export default withProfile(<Profile />);
