import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { HeaderView } from '../header-view';
import { useDaoType } from 'hooks/useDaoType';
import { HeaderNavSubLink } from 'components/new-header/lib/getHeaderNav';
import css from './header-nav.module.scss';

interface HeaderNavProps {
    daoId: string;
    accountId: string;
    links: HeaderNavSubLink[];
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ daoId, accountId, links }) => {
    const daoType = useDaoType();

    if (!links.length) return null;

    return (
        <div className={css.nav}>
            <div className="container">
                <div className={css.nav_list}>
                    {links.map((link) => {
                        if (link.daoType && link.daoType !== daoType) return null;
                        return (
                            <React.Fragment key={link.name}>
                                {link.type === 'dashboard-dash' && (
                                    <HeaderView
                                        name={link.name}
                                        href={link.getHref({ daoId, accountId })}
                                        data-analytics-click={`header_nav_dashboard`}
                                    />
                                )}
                                {link.type === 'link' && (
                                    <NavLink
                                        to={link.getHref({ daoId, accountId })}
                                        className={css.nav_item}
                                        end={link.exact}
                                        data-analytics-click={`header_nav_${link.name}`}
                                    >
                                        <span>{link.name}</span>
                                    </NavLink>
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
