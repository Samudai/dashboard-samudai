import React, { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate, useParams } from 'react-router-dom';
import { HeaderNavItem, getProfileNav } from './lib/getHeaderNav';
import { HeaderNav } from './ui/header-nav';
import { HeaderSearch } from './ui/header-search';
import { HeaderUser } from './ui/header-user';
import clsx from 'clsx';
import { changeDaoProgress, selectAccess, selectActiveDao, selectMember } from 'store/features/common/slice';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import FeedSoon from 'components/@popups/feed-soon';
import NotificationIcon from 'ui/SVG/Notification';
import SidebarIcons from 'ui/SVG/sidebar';
import { getActiveNav, getHeaderNav } from './lib';
import css from './header.module.scss';
import { HeaderNotifications } from './ui/header-notifications';
import { DaoProgressbar } from 'components/@pages/discovery-dao';
import daoCss from 'pages/discovery/dao/dao.module.scss';
import { useGetDaoProgressQuery } from 'store/services/Dao/dao';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';

const nav = getHeaderNav();
const profileNav = getProfileNav();

const Header: React.FC = () => {
    const activeDao = useTypedSelector(selectActiveDao);
    const accessDao = useTypedSelector(selectAccess);
    const accountData = useTypedSelector(selectMember);
    const dispatch = useTypedDispatch();
    const location = useLocation();
    const [activeLink, setActiveLink] = useState(
        getActiveNav(location.pathname, { daoId: activeDao, accountId: accountData?.data?.member_id })
    );
    const [currLink, setCurrLink] = useState(
        getActiveNav(location.pathname, { daoId: activeDao, accountId: accountData?.data?.member_id })
    );
    const firstRender = useRef(false);
    const feedModal = usePopup();
    const navigate = useNavigate();
    const {data} = useGetDaoProgressQuery(activeDao!, {skip: !activeDao && accessDao !== AccessEnums.AccessType.MANAGE_DAO});

    const progress = useMemo(() => {
        let level = 0;
        const daoProgress = data?.data?.items;
        if (daoProgress) {
            Object.values(daoProgress).forEach(item => {
                if (item) {
                    level = level + 1;
                }
                else return;
            })
        }
        return level;
    }, [data])

    useEffect(() => {
        const daoProgress = data?.data?.items;
        if (daoProgress) {
            dispatch(changeDaoProgress({daoProgress}))
        }
    }, [data])

    useEffect(() => {
        if (!firstRender.current) {
            firstRender.current = true;
            return;
        }
        setActiveLink(getActiveNav(location.pathname, { 
            daoId: activeDao,
            accountId: accountData?.data?.member_id
        }));
        setCurrLink(getActiveNav(location.pathname, { 
            daoId: activeDao,
            accountId: accountData?.data?.member_id
        }));
    }, [activeDao, location.pathname, accountData]);

    useEffect(() => {
        setCurrLink(activeLink);
    }, [activeLink])

    return (
        <header
            className={clsx(css.header, currLink.groupName === '' && css.headerNone)}
            onMouseLeave={() => setCurrLink(activeLink)}   
        >
            <div className="container">
                <div className={css.header_content}>
                    <nav className={css.header_nav}>
                        {nav.map((item) => (
                            <button
                                onClick={() => {
                                    setActiveLink({
                                        groupName: item.name,
                                        links: item.sublinks.slice(),
                                    });
                                    navigate(item.sublinks[0].getHref({
                                        daoId: activeDao,
                                        accountId: accountData?.data?.member_id || '',
                                    }));
                                }}
                                className={clsx(
                                    css.header_nav_item,
                                    currLink.groupName === item.name && css.header_nav_itemActive
                                )}
                                key={item.name}
                                onMouseEnter={() => setCurrLink({
                                    groupName: item.name,
                                    links: item.sublinks.slice(),
                                })}
                            >
                                {<item.icon />}
                                <span>{item.name}</span>
                            </button>
                        ))}
                    </nav>

                    <button className={css.header_feedBtn} onClick={feedModal.open}>
                        <span>Feed</span>
                        <img src="/img/icons/stars.png" alt="✦" />
                    </button>

                    <HeaderSearch className={css.header_search} />

                    <div className={css.header_controls}>
                        {/* <NavLink 
                            to={`/${activeDao}/notifications`}
                            className={css.header_controls_btn}
                        >
                            <NotificationIcon />
                        </NavLink> */}
                        <HeaderNotifications 
                            activeDao={activeDao}
                        />
                        <button className={css.header_controls_btn} onClick={() => navigate('/messages')}>
                            <SidebarIcons.Sms />
                        </button>
                    </div>

                    <div
                        className={clsx(
                            css.header_user,
                            currLink.groupName === profileNav.name && css.header_nav_itemActive
                        )}
                        onClick={() => {
                            setActiveLink({
                                groupName: profileNav.name,
                                links: profileNav.sublinks.slice(),
                            });
                            navigate(profileNav.sublinks[0].getHref({
                                daoId: activeDao,
                                accountId: accountData?.data?.member_id || '',
                            }));
                        }}
                        onMouseEnter={() => setCurrLink({
                            groupName: profileNav.name,
                            links: profileNav.sublinks.slice(),
                        })}
                    >
                        <HeaderUser />
                    </div>

                </div>
            </div>
            <HeaderNav
                daoId={activeDao}
                accountId={accountData?.data?.member_id || ''}
                links={currLink.links}
            />
            {!!activeDao && accessDao === AccessEnums.AccessType.MANAGE_DAO && (
                <div className={daoCss.dao_progress}>
                    <DaoProgressbar
                        progress={progress}
                        steps={[
                            <div className={daoCss.progress_item} data-active={(progress as any) === 0}>
                                <div className={daoCss.progress_icon}>
                                    {progress >= 1 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )}
                                </div>

                                <p className={daoCss.progress_text}>DISCORD CONNECT</p>
                            </div>,

                            <div className={daoCss.progress_item} data-active={(progress as any) === 1}>
                                <div className={daoCss.progress_icon}>
                                    {progress >= 2 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )}
                                </div>

                                <p className={daoCss.progress_text}>COMPLETE PROFILE</p>
                            </div>,

                            <div className={daoCss.progress_item} data-active={(progress as any) === 2}>
                                <div className={daoCss.progress_icon}>
                                    <div className={daoCss.progress_circle}>
                                        {progress >= 3 && <img src="/img/icons/mark.png" alt="mark" />}
                                        {progress < 3 && (
                                            <img src="/img/icons/lightning.png" alt="mark" />
                                        )}
                                    </div>
                                </div>

                                <p className={daoCss.progress_text}>INVITE YOUR FRIENDS</p>
                                <a href="/" className={daoCss.progress_link}>
                                    Get your Subdomain
                                </a>
                            </div>,

                            <div className={daoCss.progress_item} data-active={(progress as any) === 3}>
                                <div className={daoCss.progress_icon}>
                                    {progress >= 4 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )}
                                </div>

                                <p className={daoCss.progress_text}>
                                    MAKE CONNECTIONS
                                </p>
                            </div>,

                            <div className={daoCss.progress_item} data-active={(progress as any) === 4}>
                                <div className={daoCss.progress_icon}>
                                    {progress >= 5 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )}
                                </div>

                                <p className={daoCss.progress_text} data-sm>
                                    TIME TO EXPLORE WORK
                                </p>
                            </div>,

                            <div className={daoCss.progress_item} data-active={(progress as any) === 5}>
                                <div className={daoCss.progress_icon}>
                                    {progress < 6 && (
                                        <div className={daoCss.progress_square}>
                                            <img 
                                                src="/img/icons/exclusive-nft.png" 
                                                alt="mark" 
                                            />
                                        </div>)}
                                    {progress >= 7 && (
                                        <div className={daoCss.progress_circle}>
                                            <img src="/img/icons/mark.png" alt="mark" />
                                        </div>
                                    )}
                                </div>

                                <p className={daoCss.progress_collab} style={{ maxWidth: 55 }}>EXCLUSIVE NFT</p>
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
        </header>
    );
};

export default Header;
