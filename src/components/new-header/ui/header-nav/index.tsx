import React from 'react';
import { NavLink } from 'react-router-dom';
import { HeaderNavSubLink } from 'components/new-header/lib/getHeaderNav';
import css from './header-nav.module.scss';
import { HeaderView } from '../header-view';

interface HeaderNavProps {
    daoId: string;
    links: HeaderNavSubLink[];
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ daoId, links }) => {
    if (!links.length) return null;
    return (
        <div className={css.nav}>
            <div className="container">
                <div className={css.nav_list}>
                    {links.map((link) => (
                        <React.Fragment key={link.name}>
                            {link.type === 'dashboard-dash' && (
                                <HeaderView 
                                    name={link.name}
                                    href={link.getHref({ daoId })}
                                />
                            )}
                            {link.type === 'link' && (
                                <NavLink to={link.getHref({ daoId })} className={css.nav_item}>
                                    <span>{link.name}</span>
                                </NavLink>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
};
