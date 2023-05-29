import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate, useParams } from 'react-router-dom';
import { HeaderNavItem, getProfileNav } from './lib/getHeaderNav';
import { HeaderNav } from './ui/header-nav';
import { HeaderSearch } from './ui/header-search';
import { HeaderUser } from './ui/header-user';
import clsx from 'clsx';
import { selectActiveDao, selectMember } from 'store/features/common/slice';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import FeedSoon from 'components/@popups/feed-soon';
import NotificationIcon from 'ui/SVG/Notification';
import SidebarIcons from 'ui/SVG/sidebar';
import { getActiveNav, getHeaderNav } from './lib';
import css from './header.module.scss';

const nav = getHeaderNav();
const profileNav = getProfileNav();

const Header: React.FC = () => {
    const activeDao = useTypedSelector(selectActiveDao);
    const accountData = useTypedSelector(selectMember);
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
                        {nav.map((item) => (
                            <button
                                onClick={() => {
                                    setActiveLink({
                                        groupName: item.name,
                                        links: item.sublinks.slice(),
                                    });
                                    navigate(
                                        item.sublinks[0].getHref({
                                            daoId: activeDao,
                                            accountId: accountData?.data?.member_id || '',
                                        })
                                    );
                                }}
                                data-analytics-click={`header_item_${item.name}`}
                                className={clsx(
                                    css.header_nav_item,
                                    currLink.groupName === item.name && css.header_nav_itemActive
                                )}
                                key={item.name}
                                onMouseEnter={() =>
                                    setCurrLink({
                                        groupName: item.name,
                                        links: item.sublinks.slice(),
                                    })
                                }
                            >
                                {<item.icon />}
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
                        <NavLink
                            to={`/${activeDao}/notifications`}
                            className={css.header_controls_btn}
                            data-analytics-click="header_notifications_button"
                        >
                            <NotificationIcon />
                        </NavLink>
                        <button
                            className={css.header_controls_btn}
                            onClick={() => navigate('/messages')}
                            data-analytics-click="header_messages_button"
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
            <PopupBox
                active={feedModal.active}
                onClose={feedModal.close}
                children={<FeedSoon onClose={feedModal.close} />}
            />
        </header>
    );
};

export default Header;
