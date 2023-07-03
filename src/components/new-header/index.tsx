import React, { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate, useParams } from 'react-router-dom';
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
    selectAccess,
    selectActiveDao,
    selectMember,
} from 'store/features/common/slice';
import { useGetDaoProgressQuery } from 'store/services/Dao/dao';
import { useGetContributorProgressQuery } from 'store/services/userProfile/userProfile';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import daoCss from 'pages/discovery/dao/dao.module.scss';
import { DaoProgressbar } from 'components/@pages/discovery-dao';
import { ClaimSubdomainModal } from 'components/@pages/new-onboarding';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import FeedSoon from 'components/@popups/feed-soon';
import NotificationIcon from 'ui/SVG/Notification';
import SidebarIcons from 'ui/SVG/sidebar';
import { getMemberId } from 'utils/utils';
import { getActiveNav, getHeaderNav } from './lib';
import css from './header.module.scss';
import { selectNewMessage } from 'store/features/notifications/slice';
import { JoinDaoModal } from 'components/@pages/new-onboarding/ui/join-dao-modal';
import { CollaborationPassModal } from 'components/@pages/new-onboarding/ui/collaboration-pass-modal';
import { ClaimNFTModal } from 'components/@pages/new-onboarding/ui/claim-nft-modal';

const nav = getHeaderNav();
const profileNav = getProfileNav();

const Header: React.FC = () => {
    const { daoid } = useParams();

    const activeDao = useTypedSelector(selectActiveDao);
    const accessDao = useTypedSelector(selectAccess);
    const accountData = useTypedSelector(selectMember);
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
        skip: !activeDao && accessDao !== AccessEnums.AccessType.MANAGE_DAO,
    });
    const { data: contributorProgressResponse } = useGetContributorProgressQuery(memberid!, {
        skip: !memberid,
    });
    const memberType = localStorage.getItem('account_type');
    const trialDashboard = useTypedSelector(selectTrialDashboard);
    const newMessageStatus = useTypedSelector(selectNewMessage);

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
        console.log(daoProgressResponse)
        if (daoProgressData) {
            if (daoProgressData.post_a_job) {
                collaborationModal.open();
            } else if (
                daoProgressData.invite_members &&
                memberType === 'admin' &&
                !!activeDao &&
                accessDao === AccessEnums.AccessType.MANAGE_DAO &&
                accountData &&
                !accountData.data?.subdomain
            ) {
                subdomainModal.open({
                    type: 'dao',
                });
            }
            dispatch(changeDaoProgress({ daoProgress: daoProgressData }));
            Object.values(daoProgressData).forEach((item) => {
                if (item) {
                    level = level + 1;
                } else return;
            });
        }
        return level + 1;
    }, [daoProgressResponse, accountData, memberType]);

    const contributorProgress = useMemo(() => {
        let level = 0;
        const contributorProgressData = contributorProgressResponse?.data?.items;
        if (contributorProgressData) {
            if (contributorProgressData.apply_for_job) {
                nftModal.open();
            } else if (
                contributorProgressData.invite_members &&
                memberType === 'contributor' &&
                accountData &&
                !accountData.data?.subdomain
            ) {
                subdomainModal.open({
                    type: 'contributor',
                });
            }
            dispatch(changeContributorProgress({ contributorProgress: contributorProgressData }));
            Object.values(contributorProgressData).forEach((item) => {
                if (item) {
                    level = level + 1;
                } else return;
            });
        }
        return level + 1;
    }, [contributorProgressResponse, accountData, memberType]);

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
                                    onClick={() => {
                                        if (item.name === 'Workspace' && !activeDao) {
                                            return joinDaoModal.open()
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
                                    }}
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
                    </div>
                </div>
            </div>
            <HeaderNav
                daoId={activeDao}
                accountId={accountData?.data?.member_id || ''}
                links={currLink.links}
                name={currLink.groupName}
            />
            {memberType === 'contributor' && !trialDashboard && (
                <div className={daoCss.dao_progress}>
                    <DaoProgressbar
                        progress={contributorProgress}
                        steps={[
                            <div
                                className={daoCss.progress_item}
                                data-active={(contributorProgress as any) === 0}
                            >
                                <div className={daoCss.progress_icon}>
                                    {contributorProgress >= 1 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )}
                                </div>

                                <p className={daoCss.progress_text}>DISCORD CONNECT</p>
                            </div>,

                            <div
                                className={daoCss.progress_item}
                                data-active={(contributorProgress as any) === 1}
                            >
                                <div className={daoCss.progress_icon}>
                                    {contributorProgress >= 2 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )}
                                </div>

                                <button
                                    className={daoCss.progress_text}
                                    onClick={() =>
                                        navigate(`/${getMemberId()}/settings/contributor`)
                                    }
                                    disabled={(contributorProgress as any) !== 1}
                                    style={
                                        (contributorProgress as any) !== 1
                                            ? { cursor: 'default' }
                                            : {}
                                    }
                                >
                                    COMPLETE PROFILE
                                </button>
                            </div>,

                            <div
                                className={daoCss.progress_item}
                                data-active={(contributorProgress as any) === 2}
                            >
                                <div className={daoCss.progress_icon}>
                                    <div className={daoCss.progress_circle}>
                                        {contributorProgress >= 3 && (
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        )}
                                        {contributorProgress < 3 && (
                                            <img src="/img/icons/lightning.png" alt="mark" />
                                        )}
                                    </div>
                                </div>

                                <button
                                    className={daoCss.progress_text}
                                    onClick={() => {}}
                                    disabled={(contributorProgress as any) !== 2}
                                    style={
                                        (contributorProgress as any) !== 2
                                            ? { cursor: 'default' }
                                            : {}
                                    }
                                >
                                    INVITE YOUR FRIENDS
                                </button>
                                <button
                                    className={daoCss.progress_link}
                                    onClick={() =>
                                        subdomainModal.open({
                                            type: 'contributor',
                                        })
                                    }
                                    disabled={(daoProgress as any) < 3}
                                    style={(daoProgress as any) < 3 ? { cursor: 'default' } : {}}
                                >
                                    Get your Subdomain
                                </button>
                            </div>,

                            <div
                                className={daoCss.progress_item}
                                data-active={(contributorProgress as any) === 3}
                            >
                                <div className={daoCss.progress_icon}>
                                    {contributorProgress >= 4 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )}
                                </div>

                                <button
                                    className={daoCss.progress_text}
                                    onClick={() => navigate(`/discovery/contributor`)}
                                    disabled={(contributorProgress as any) !== 3}
                                    style={
                                        (contributorProgress as any) !== 3
                                            ? { cursor: 'default' }
                                            : {}
                                    }
                                >
                                    CONNECT WITH 2 CONTRIBUTORS
                                </button>
                            </div>,

                            <div
                                className={daoCss.progress_item}
                                data-active={(contributorProgress as any) === 4}
                            >
                                <div className={daoCss.progress_icon}>
                                    {contributorProgress >= 5 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )}
                                </div>

                                <button
                                    className={daoCss.progress_text}
                                    onClick={() => navigate(`/jobs/tasks`)}
                                    disabled={(contributorProgress as any) !== 3}
                                    style={
                                        (contributorProgress as any) !== 3
                                            ? { cursor: 'default' }
                                            : {}
                                    }
                                >
                                    APPLY FOR A JOB
                                </button>
                            </div>,

                            <div
                                className={daoCss.progress_item}
                                data-active={(contributorProgress as any) === 5}
                            >
                                <div className={daoCss.progress_icon}>
                                    {contributorProgress < 6 && (
                                        <button
                                            className={daoCss.progress_square}
                                            onClick={collaborationModal.open}
                                            disabled={(daoProgress as any) < 5}
                                            style={
                                                (daoProgress as any) < 5 ? { cursor: 'default' } : {}
                                            }
                                        >
                                            <img src="/img/icons/exclusive-nft.png" alt="mark" />
                                        </button>
                                    )}
                                    {/* {contributorProgress >= 7 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )} */}
                                </div>

                                <p className={daoCss.progress_collab} style={{ maxWidth: 55 }}>
                                    EXCLUSIVE NFT
                                </p>
                            </div>,
                        ]}
                    />
                </div>
            )}
            {memberType === 'admin' &&
                !trialDashboard &&
                !!activeDao &&
                accessDao === AccessEnums.AccessType.MANAGE_DAO && (
                    <div className={daoCss.dao_progress}>
                        <DaoProgressbar
                            progress={daoProgress}
                            steps={[
                                <div
                                    className={daoCss.progress_item}
                                    data-active={(daoProgress as any) === 0}
                                >
                                    <div className={daoCss.progress_icon}>
                                        {daoProgress >= 1 && (
                                            <div className={daoCss.progress_circle}>
                                                <img src="/img/icons/mark.png" alt="mark" />
                                            </div>
                                        )}
                                    </div>

                                    <p className={daoCss.progress_text}>DISCORD CONNECT</p>
                                </div>,

                                <div
                                    className={daoCss.progress_item}
                                    data-active={(daoProgress as any) === 1}
                                >
                                    <div className={daoCss.progress_icon}>
                                        {daoProgress >= 2 && (
                                            <div className={daoCss.progress_circle}>
                                                <img src="/img/icons/mark.png" alt="mark" />
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        className={daoCss.progress_text}
                                        onClick={() =>
                                            navigate(`/${activeDao}/settings/dao/profile`)
                                        }
                                        disabled={(daoProgress as any) !== 1}
                                        style={
                                            (daoProgress as any) !== 1 ? { cursor: 'default' } : {}
                                        }
                                        data-analytics-click="complete_profile_button"
                                    >
                                        COMPLETE PROFILE
                                    </button>
                                </div>,

                                <div
                                    className={daoCss.progress_item}
                                    data-active={(daoProgress as any) === 2}
                                >
                                    <div className={daoCss.progress_icon}>
                                        {daoProgress >= 3 && (
                                            <div className={daoCss.progress_circle}>
                                                <img src="/img/icons/mark.png" alt="mark" />
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        className={daoCss.progress_text}
                                        onClick={() => navigate(`/${activeDao}/dashboard/1`)}
                                        disabled={(daoProgress as any) !== 2}
                                        style={
                                            (daoProgress as any) !== 2 ? { cursor: 'default' } : {}
                                        }
                                        data-analytics-click="explore_workspace_button"
                                    >
                                        EXPLORE WORKSPACE
                                    </button>
                                </div>,

                                <div
                                    className={daoCss.progress_item}
                                    data-active={(daoProgress as any) === 3}
                                >
                                    <div className={daoCss.progress_icon}>
                                        <div className={daoCss.progress_circle}>
                                            {daoProgress >= 4 && (
                                                <img src="/img/icons/mark.png" alt="mark" />
                                            )}
                                            {daoProgress < 4 && (
                                                <img src="/img/icons/lightning.png" alt="mark" />
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        className={daoCss.progress_text}
                                        onClick={() => {}}
                                        disabled={(daoProgress as any) !== 3}
                                        style={
                                            (daoProgress as any) !== 3 ? { cursor: 'default' } : {}
                                        }
                                    >
                                        INVITE YOUR FRIENDS
                                    </button>
                                    <button
                                        className={daoCss.progress_link}
                                        onClick={() =>
                                            subdomainModal.open({
                                                type: 'dao',
                                            })
                                        }
                                        disabled={(daoProgress as any) < 3}
                                        style={
                                            (daoProgress as any) < 3 ? { cursor: 'pointer' } : {}
                                        }
                                    >
                                        Get your Subdomain
                                    </button>
                                </div>,

                                <div
                                    className={daoCss.progress_item}
                                    data-active={(daoProgress as any) === 4}
                                >
                                    <div className={daoCss.progress_icon}>
                                        {daoProgress >= 5 && (
                                            <div className={daoCss.progress_circle}>
                                                <img src="/img/icons/mark.png" alt="mark" />
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        className={daoCss.progress_text}
                                        onClick={() => navigate(`/${activeDao}/projects`)}
                                        disabled={(daoProgress as any) !== 4}
                                        style={
                                            (daoProgress as any) !== 4 ? { cursor: 'default' } : {}
                                        }
                                    >
                                        LET'S CREATE A PROJECT
                                    </button>
                                </div>,

                                <div
                                    className={daoCss.progress_item}
                                    data-active={(daoProgress as any) === 5}
                                >
                                    <div className={daoCss.progress_icon}>
                                        {daoProgress >= 6 && (
                                            <div className={daoCss.progress_circle}>
                                                <img src="/img/icons/mark.png" alt="mark" />
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        className={daoCss.progress_text}
                                        onClick={() => navigate(`/jobs/tasks`)}
                                        disabled={(daoProgress as any) !== 5}
                                        style={
                                            (daoProgress as any) !== 5 ? { cursor: 'default' } : {}
                                        }
                                    >
                                        LET'S PUT A JOB
                                    </button>
                                </div>,

                                <div
                                    className={daoCss.progress_item}
                                    data-active={(daoProgress as any) === 6}
                                >
                                    <div className={daoCss.progress_icon}>
                                        {daoProgress < 7 && (
                                            <button
                                                className={daoCss.progress_square}
                                                onClick={collaborationModal.open}
                                                disabled={(daoProgress as any) < 6}
                                                style={
                                                    (daoProgress as any) < 6 ? { cursor: 'default' } : {}
                                                }
                                            >
                                                <img src="/img/icons/handshake.png" alt="mark" />
                                            </button>
                                        )}
                                        {/* {daoProgress >= 8 && (
                                            <div className={daoCss.progress_circle}>
                                                <img src="/img/icons/mark.png" alt="mark" />
                                            </div>
                                        )} */}
                                    </div>

                                    <p className={daoCss.progress_collab} style={{ maxWidth: 55 }}>
                                        Collaboration Pass
                                    </p>
                                </div>,
                            ]}
                        />
                    </div>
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
