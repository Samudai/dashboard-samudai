import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { HeaderNavItem, getProfileNav } from './lib/getHeaderNav';
import { HeaderNav } from './ui/header-nav';
import { HeaderNotifications } from './ui/header-notifications';
import { HeaderSearch } from './ui/header-search';
import { HeaderUser } from './ui/header-user';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { selectTrialDashboard } from 'store/features/Onboarding/slice';
import {
    changeContributorProgress,
    changeDaoProgress,
    changeDaoSubdomainClaimed,
    changeMemberSubdomainClaimed,
    selectAccess,
    selectActiveDao,
    selectContributorProgress,
    selectDaoProgress,
    selectDaoSubdomainClaimed,
    selectMember,
    selectMemberSubdomainClaimed,
} from 'store/features/common/slice';
import {
    useGetDaoProgressQuery,
    useUpdateDaoProgressMutation,
    useLazyCheckSubdomainAccessForDaoQuery,
} from 'store/services/Dao/dao';
import {
    useGetContributorProgressQuery,
    useUpdateContributorProgressMutation,
    useLazyCheckSubdomainAccessForMemberQuery,
} from 'store/services/userProfile/userProfile';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { ClaimSubdomainModal } from 'components/@pages/new-onboarding';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import FeedSoon from 'components/@popups/feed-soon';
import SidebarIcons from 'ui/SVG/sidebar';
import { getMemberId } from 'utils/utils';
import { getActiveNav, getHeaderNav } from './lib';
import css from './header.module.scss';
import { selectNewMessage } from 'store/features/notifications/slice';
import { JoinDaoModal } from 'components/@pages/new-onboarding/ui/join-dao-modal';
import { CollaborationPassModal } from 'components/@pages/new-onboarding/ui/collaboration-pass-modal';
import { ClaimNFTModal } from 'components/@pages/new-onboarding/ui/claim-nft-modal';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import { DaoProgressBar } from './ui/progress-bar/DaoProgressBar';
import { ContributorProgressBar } from './ui/progress-bar/ContributorProgressBar';
import { PointAnimation } from 'ui/point-animation';
import mixpanel from 'utils/mixpanel/mixpanelInit';

const nav = getHeaderNav();
const profileNav = getProfileNav();

const Header: React.FC = () => {
    const { daoid } = useParams();
    const [showContributorProgress, setShowContributorProgress] = useState(false);
    const [showDaoProgress, setShowDaoProgress] = useState(false);

    const activeDao = useTypedSelector(selectActiveDao);
    const accessDao = useTypedSelector(selectAccess);
    const accountData = useTypedSelector(selectMember);
    const daoSubdomainClaimed = useTypedSelector(selectDaoSubdomainClaimed);
    const memberSubdomainClaimed = useTypedSelector(selectMemberSubdomainClaimed);
    const dispatch = useTypedDispatch();
    const location = useLocation();
    const [activeLink, setActiveLink] = useState(
        getActiveNav(location.pathname, {
            daoId: activeDao,
            accountId: accountData?.data?.member_id,
            currentDaoId: daoid,
        })
    );
    const [currLink, setCurrLink] = useState(
        getActiveNav(location.pathname, {
            daoId: activeDao,
            accountId: accountData?.data?.member_id,
            currentDaoId: daoid,
        })
    );
    const firstRender = useRef(false);
    const navigate = useNavigate();
    const memberid = getMemberId();
    const { data: daoProgressResponse } = useGetDaoProgressQuery(activeDao!, {
        skip: !activeDao && !accessDao?.includes(AccessEnums.AccessType.MANAGE_DAO),
    });
    const { data: contributorProgressResponse } = useGetContributorProgressQuery(memberid!, {
        skip: !memberid,
    });
    const [checkSubdomainAccessForDao] = useLazyCheckSubdomainAccessForDaoQuery();
    const [checkAccessSubdomainForMember] = useLazyCheckSubdomainAccessForMemberQuery();
    const [updateContributorProgress] = useUpdateContributorProgressMutation();
    const [updateDaoProgress] = useUpdateDaoProgressMutation();
    const memberType = localStorage.getItem('account_type');
    const trialDashboard = useTypedSelector(selectTrialDashboard);
    const newMessageStatus = useTypedSelector(selectNewMessage);
    const currDaoProgress = useTypedSelector(selectDaoProgress);
    const currContributorProgress = useTypedSelector(selectContributorProgress);

    const joinDaoModal = usePopup();
    const feedModal = usePopup();
    const subdomainModal = usePopup<{
        type: 'dao' | 'contributor';
    }>();
    const collaborationModal = usePopup();
    const nftModal = usePopup();

    const daoProgress = useMemo(() => {
        let level = 0;
        const daoProgressData = daoProgressResponse?.data?.items;
        if (daoProgressData) {
            if (
                daoProgressData.invite_members &&
                memberType === 'admin' &&
                !!activeDao &&
                accessDao?.includes(AccessEnums.AccessType.MANAGE_DAO) &&
                !daoSubdomainClaimed
            ) {
                subdomainModal.open({
                    type: 'dao',
                });
            }
            dispatch(changeDaoProgress({ daoProgress: daoProgressData }));
            for (const key in ActivityEnums.DAOItems) {
                const value = ActivityEnums.DAOItems[key as keyof typeof ActivityEnums.DAOItems];
                if (daoProgressData[value]) {
                    level = level + 1;
                } else break;
            }
        }
        if (level < Object.keys(ActivityEnums.DAOItems).length || !daoSubdomainClaimed) {
            setShowDaoProgress(true);
        } else {
            setShowDaoProgress(false);
        }
        return level + 1;
    }, [daoProgressResponse, memberType, daoSubdomainClaimed, accessDao, activeDao]);

    const contributorProgress = useMemo(() => {
        let level = 0;
        const contributorProgressData = contributorProgressResponse?.data?.items;
        if (contributorProgressData) {
            if (
                contributorProgressData.invite_members &&
                memberType === 'contributor' &&
                !memberSubdomainClaimed
            ) {
                subdomainModal.open({
                    type: 'contributor',
                });
            }
            dispatch(changeContributorProgress({ contributorProgress: contributorProgressData }));
            for (const key in ActivityEnums.ContributorItems) {
                const value =
                    ActivityEnums.ContributorItems[
                        key as keyof typeof ActivityEnums.ContributorItems
                    ];
                if (contributorProgressData[value]) {
                    level = level + 1;
                } else break;
            }
        }
        if (level < Object.keys(ActivityEnums.ContributorItems).length || !memberSubdomainClaimed) {
            setShowContributorProgress(true);
        } else {
            setShowContributorProgress(false);
        }
        return level + 1;
    }, [contributorProgressResponse, memberSubdomainClaimed, memberType]);

    const handleNavClick = (item: HeaderNavItem) => {
        if (item.name === 'Workspace' && !activeDao) {
            return joinDaoModal.open();
        }
        if (item.name === 'Jobs') {
            if (!currContributorProgress.apply_for_job) {
                updateContributorProgress({
                    memberId: getMemberId(),
                    itemId: ActivityEnums.ContributorItems.APPLY_FOR_JOB,
                })
                    .unwrap()
                    .then(() => {
                        dispatch(
                            changeContributorProgress({
                                contributorProgress: {
                                    ...currContributorProgress,
                                    apply_for_job: true,
                                },
                            })
                        );
                        mixpanel.track('contributor_apply_for_job', {
                            dao_id: daoid!,
                            member_id: getMemberId(),
                            timestamp: new Date().toUTCString(),
                        });
                    })
                    .catch((err) => console.log(err));
            }
            if (!currDaoProgress.post_a_job) {
                updateDaoProgress({
                    daoId: activeDao!,
                    itemId: ActivityEnums.DAOItems.POST_A_JOB,
                })
                    .unwrap()
                    .then(() => {
                        dispatch(
                            changeDaoProgress({
                                daoProgress: { ...currDaoProgress, post_a_job: true },
                            })
                        );
                        mixpanel.track('admin_post_a_job', {
                            dao_id: daoid!,
                            member_id: getMemberId(),
                            timestamp: new Date().toUTCString(),
                        });
                    })
                    .catch((err) => console.log(err));
            }
        }
        setActiveLink({
            groupName: item.name,
            links: item.sublinks.slice(),
        });
        navigate(
            item.sublinks[0].getHref({
                daoId: activeDao,
                accountId: accountData?.data?.member_id || '',
                currentDaoId: activeDao,
            })
        );
    };

    useEffect(() => {
        const fn = async () => {
            const res = await checkSubdomainAccessForDao(activeDao!).unwrap();
            if (res.data?.access) {
                dispatch(changeDaoSubdomainClaimed({ daoSubdomainClaimed: true }));
            } else if (res.data) {
                dispatch(changeDaoSubdomainClaimed({ daoSubdomainClaimed: false }));
            }
        };
        if (activeDao) fn();
    }, [activeDao]);

    useEffect(() => {
        const fn = async () => {
            const res = await checkAccessSubdomainForMember(memberid!).unwrap();
            if (res.data?.access) {
                dispatch(changeMemberSubdomainClaimed({ memberSubdomainClaimed: true }));
            } else if (res.data) {
                dispatch(changeMemberSubdomainClaimed({ memberSubdomainClaimed: false }));
            }
        };
        if (activeDao) fn();
    }, [memberid]);

    useEffect(() => {
        if (!firstRender.current) {
            firstRender.current = true;
            return;
        }

        setActiveLink(
            getActiveNav(location.pathname, {
                daoId: activeDao,
                accountId: accountData?.data?.member_id,
                currentDaoId: daoid,
            })
        );
        setCurrLink(
            getActiveNav(location.pathname, {
                daoId: activeDao,
                accountId: accountData?.data?.member_id,
                currentDaoId: daoid,
            })
        );
    }, [activeDao, location.pathname, accountData, daoid]);

    useEffect(() => {
        setCurrLink(activeLink);
    }, [activeLink]);

    return (
        <header
            className={clsx(css.header, currLink.groupName === '' && css.headerNone)}
            onMouseLeave={() => setCurrLink(activeLink)}
            data-analytics-parent="header"
        >
            <div className="container">
                <div className={css.header_content}>
                    <nav className={css.header_nav}>
                        {nav
                            .filter((item) => item.name !== 'Settings')
                            .map((item) => (
                                <button
                                    onClick={() => handleNavClick(item)}
                                    data-analytics-click={`header_item_${item.name}`}
                                    className={clsx(
                                        css.header_nav_item,
                                        currLink.groupName === item.name &&
                                            css.header_nav_itemActive
                                    )}
                                    key={item.name}
                                    onMouseEnter={() =>
                                        setCurrLink({
                                            groupName: item.name,
                                            links: item.sublinks.slice(),
                                        })
                                    }
                                >
                                    {item.icon && <item.icon />}
                                    <span>{item.name}</span>
                                    {item.name === 'Workspace' &&
                                        !trialDashboard &&
                                        memberType === 'admin' &&
                                        (daoProgress === 1 ||
                                            daoProgress === 2 ||
                                            daoProgress === 3) &&
                                        currLink?.groupName !== 'Workspace' && (
                                            <PointAnimation className={css.point} />
                                        )}
                                    {item.name === 'Discovery' &&
                                        memberType === 'contributor' &&
                                        contributorProgress === 3 &&
                                        currLink?.groupName !== 'Discovery' && (
                                            <PointAnimation className={css.point} />
                                        )}
                                    {item.name === 'Jobs' &&
                                        ((memberType === 'contributor' &&
                                            contributorProgress === 4) ||
                                            (memberType === 'admin' && daoProgress === 5)) &&
                                        currLink?.groupName !== 'Jobs' && (
                                            <PointAnimation className={css.point} />
                                        )}
                                </button>
                            ))}
                    </nav>

                    <button
                        className={css.header_feedBtn}
                        onClick={feedModal.open}
                        data-analytics-click={`header_item_feed`}
                    >
                        <span>Feed</span>
                        <img src="/img/icons/stars.png" alt="✦" />
                    </button>

                    <HeaderSearch className={css.header_search} />

                    <div className={css.header_controls}>
                        {/* <NavLink 
                            to={`/${activeDao}/notifications`}
                            className={css.header_controls_btn}
                            data-analytics-click="header_notifications_button"
                        >
                            <NotificationIcon />
                        </NavLink> */}
                        <HeaderNotifications activeDao={activeDao} />
                        <button
                            className={clsx(
                                css.header_controls_btn,
                                newMessageStatus && css.header_controls_btn_active
                            )}
                            onClick={() => navigate('/messages')}
                        >
                            <SidebarIcons.Sms />
                        </button>
                    </div>

                    <div
                        className={clsx(
                            css.header_user,
                            currLink.groupName === profileNav.name && css.header_nav_itemActive
                        )}
                        onClick={() => {
                            navigate(
                                profileNav.sublinks[0].getHref({
                                    daoId: activeDao,
                                    accountId: accountData?.data?.member_id || '',
                                })
                            );
                        }}
                        onMouseEnter={() => {
                            // const links = nav.find(route => route?.name === 'Account')!
                            setCurrLink({
                                groupName: profileNav.name || '',
                                links: profileNav.sublinks,
                            });
                        }}
                    >
                        <HeaderUser />
                        {memberType === 'contributor' &&
                            activeLink?.groupName !== 'Account' &&
                            (contributorProgress === 1 || contributorProgress === 2) &&
                            !trialDashboard && <PointAnimation className={css.point_right} />}
                    </div>
                </div>
            </div>
            <HeaderNav
                daoId={activeDao}
                currLink={currLink}
                accountId={accountData?.data?.member_id || ''}
                links={currLink.links}
            />
            {memberType === 'contributor' && showContributorProgress && !trialDashboard && (
                <ContributorProgressBar
                    contributorProgress={contributorProgress}
                    subdomainOnClick={() => subdomainModal.open({ type: 'contributor' })}
                    nftOnClick={nftModal.open}
                />
            )}
            {memberType === 'admin' &&
                showDaoProgress &&
                !trialDashboard &&
                !!activeDao &&
                accessDao?.includes(AccessEnums.AccessType.MANAGE_DAO) && (
                    <DaoProgressBar
                        daoProgress={daoProgress}
                        subdomainOnClick={() => subdomainModal.open({ type: 'dao' })}
                        collaborationOnClick={collaborationModal.open}
                    />
                )}
            <PopupBox
                active={feedModal.active}
                onClose={feedModal.close}
                children={<FeedSoon onClose={feedModal.close} />}
            />
            <PopupBox
                active={subdomainModal.active}
                onClose={subdomainModal.close}
                children={
                    <ClaimSubdomainModal
                        type={subdomainModal.payload?.type}
                        onClose={subdomainModal.close}
                    />
                }
            />
            <PopupBox
                active={joinDaoModal.active}
                onClose={joinDaoModal.close}
                children={<JoinDaoModal onClose={joinDaoModal.close} />}
            />
            <PopupBox
                active={collaborationModal.active}
                onClose={collaborationModal.close}
                children={<CollaborationPassModal onClose={collaborationModal.close} />}
            />
            <PopupBox
                active={nftModal.active}
                onClose={nftModal.close}
                children={<ClaimNFTModal onClose={nftModal.close} />}
            />
        </header>
    );
};

export default Header;
