import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { HeaderNavItem } from './lib/getHeaderNav';
import { HeaderNav } from './ui/header-nav';
import { HeaderSearch } from './ui/header-search';
import { HeaderUser } from './ui/header-user';
import clsx from 'clsx';
import { selectAccount, selectActiveDao, selectMember } from 'store/features/common/slice';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import FeedSoon from 'components/@popups/feed-soon';
import NotificationIcon from 'ui/SVG/Notification';
import SidebarIcons from 'ui/SVG/sidebar';
import { getActiveNav, getHeaderNav } from './lib';
import css from './header.module.scss';

const nav = getHeaderNav();

const Header: React.FC = () => {
    const activeDao = useTypedSelector(selectActiveDao);
    const accountData = useTypedSelector(selectMember);
    const location = useLocation();
    const [activeLink, setActiveLink] = useState(
        getActiveNav(location.pathname, { daoId: activeDao })
    );
    const firstRender = useRef(false);
    const feedModal = usePopup();

    const onClickGroup = (item: HeaderNavItem) => {
        setActiveLink({
            groupName: item.name,
            links: item.sublinks.slice(),
        });
    };

    useEffect(() => {
        if (!firstRender.current) {
            firstRender.current = true;
            return;
        }
        setActiveLink(getActiveNav(location.pathname, { 
            daoId: activeDao,
            accountId: accountData?.data?.member_id
        }));
    }, [activeDao, location.pathname]);

    return (
        <header className={clsx(css.header, activeLink.groupName === '' && css.headerNone)}>
            <div className="container">
                <div className={css.header_content}>
                    <nav className={css.header_nav}>
                        {nav.map((item) => (
                            <button
                                onClick={() => onClickGroup(item)}
                                className={clsx(
                                    css.header_nav_item,
                                    activeLink.groupName === item.name && css.header_nav_itemActive
                                )}
                                key={item.name}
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
                        <NavLink 
                            to={`/${activeDao}/notifications`}
                            className={css.header_controls_btn}
                        >
                            <NotificationIcon />
                        </NavLink>
                        <button className={css.header_controls_btn}>
                            <SidebarIcons.Sms />
                        </button>
                    </div>

                    <HeaderUser className={css.header_user} />
                </div>
            </div>
            <HeaderNav
                daoId={activeDao}
                accountId={accountData?.data?.member_id || ''}
                links={activeLink.links}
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
