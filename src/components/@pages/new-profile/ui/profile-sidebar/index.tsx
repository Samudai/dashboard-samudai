import React, { useMemo } from 'react';
import { Skeleton } from 'components/new-skeleton';
import Switch from 'ui/Switch/Switch';
import { useFetchProfileDaos } from '../../lib/hooks';
import { ProfileConnect } from '../profile-connect';
import { ProfileDaos } from '../profile-daos';
import { ProfileSocials } from '../profile-socials';
import css from './profile-sidebar.module.scss';
import { useProfile } from '../../providers';

export const ProfileSidebar: React.FC = () => {
    const {
        subdomain,
        code,
        count,
        userData,
        loading
    } = useProfile();

    const {
        daos,
        connections
    } = useFetchProfileDaos();


    const socials = useMemo(() => {
        const obj: Record<string, string> = {};

        if(!userData?.socials) return obj;

        return userData?.socials.reduce((acc, item) => {
            if(item.url) {
                acc[item.type] = item.url;
            }
            return acc;
        }, obj);
    }, [userData])

    if(loading || !userData) {
        return (
            <Skeleton 
                styles={{
                    height: 740,
                    borderRadius: 0
                }}
            />
        )
    }

    const memberData = userData.member;

    return (
        <div className={css.sidebar}>
            {memberData.open_for_opportunity && (
                <div className={css.sidebar_label}>
                    <span>OPEN FOR JOBS</span>
                </div>
            )}

            <div className={css.avatar}>
                <img 
                    src={memberData.profile_picture || "/img/icons/user-5.png" }
                    alt="avatar" 
                    className="img-cover" 
                />
            </div>

            <h3 className={css.name}>{memberData.username}</h3>

            <p className={css.position}>Product Design Manager // design</p>

            {memberData.about && (
                <p className={css.about}>
                    Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit
                    officia consequat duis enim velit mollit.
                </p>
            )}

            <p className={css.location}>
                📍 Dubai | +4:00 GMT // design
            </p>

            {Object.keys(socials).length > 0 && (
                <div className={css.socials}>
                    <ProfileSocials {...socials} />
                </div>
            )}

            {/* <div className={css.block}>
                <div className={css.block_row}>
                    <p className={css.block_text}>Connections</p>
                    <ProjectsMember 
                        className={css.block_members}
                        values={[
                            { profile_picture: '/img/icons/user-1.png', member_id: '1', username: '1' },
                            { profile_picture: '/img/icons/user-2.png', member_id: '2', username: '2' },
                            { profile_picture: '/img/icons/user-3.png', member_id: '3', username: '3' },
                            { profile_picture: '/img/icons/user-4.png', member_id: '4', username: '4' },
                            { profile_picture: '/img/icons/user-5.png', member_id: '5', username: '5' },
                            { profile_picture: '/img/icons/user-1.png', member_id: '6', username: '6' },
                        ]}
                        disabled
                        maxShow={4}
                    />
                </div>
                <span className={css.block_divider} />
                <Button className={css.block_btn} color='orange-outlined'>
                    <span><strong>Pending Requests</strong>(206)</span>
                </Button>
            </div>

            <div className={css.block}>
                <div className={css.block_row}>
                    <p className={css.block_text}>Hourly Rate</p>
                    <p className={css.block_value}>USDT 1000</p>
                </div>
                <span className={css.block_divider} />
                <Button className={css.block_btn} color='orange-outlined'>
                    <span><strong>Edit Hourly Rates</strong></span>
                </Button>
            </div> */}

            <div className={css.connect_btn}>
                <ProfileConnect
                    subdomain={subdomain}
                    count={count} 
                    code={code}
                />
            </div>

            <div className={css.rate}>
                <p className={css.rate_text}>Hourly Rate</p>
                <p className={css.rate_value}>USDT 1000</p>
            </div>

            <div className={css.dao}>
                <h4 className={css.dao_title}>DAO</h4>

                <ProfileDaos 
                    className={css.dao_list}
                    daos={daos} 
                />
                {/* <ProjectsMember 
                    className={css.dao_member}
                    values={[
                        { profile_picture: '/img/icons/user-1.png', member_id: '1', username: '1' },
                        { profile_picture: '/img/icons/user-2.png', member_id: '2', username: '2' },
                        { profile_picture: '/img/icons/user-3.png', member_id: '3', username: '3' },
                        { profile_picture: '/img/icons/user-4.png', member_id: '4', username: '4' },
                        { profile_picture: '/img/icons/user-5.png', member_id: '5', username: '5' },
                        { profile_picture: '/img/icons/user-1.png', member_id: '6', username: '6' },
                    ]}
                    disabled
                    maxShow={5}
                /> */}
            </div>

            {/* <div className={css.openJobs}>
                <p className={css.openJobs_title}>Open for Jobs</p>
                <Switch active className={css.openJobs_switch} />
            </div> */}
        </div>
    );
};
