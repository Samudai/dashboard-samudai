import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { HeaderView } from '../header-view';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { selectTrialDashboard } from 'store/features/Onboarding/slice';
import { selectAccess, selectActiveDao } from 'store/features/common/slice';
import { useDaoType } from 'hooks/useDaoType';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { HeaderNavSubLink } from 'components/new-header/lib/getHeaderNav';
import css from './header-nav.module.scss';
import { JoinDaoModal } from 'components/@pages/new-onboarding/ui/join-dao-modal';
import { getActiveNav } from 'components/new-header/lib';
import { useProgress } from 'hooks/use-progress';
import { PointAnimation } from 'ui/point-animation';
import DiscordConnectButton from 'pages/onboarding/DiscordConnectButton';

interface HeaderNavProps {
    daoId: string;
    accountId: string;
    links: HeaderNavSubLink[];
    currLink?: ReturnType<typeof getActiveNav>;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ daoId, accountId, links, currLink }) => {
    // const { daoid: currentDaoId } = useParams();
    const currentDaoId = useTypedSelector(selectActiveDao);
    const currentAccess = useTypedSelector(selectAccess);
    const daoType = useDaoType();
    const trialDashboard = useTypedSelector(selectTrialDashboard);
    const joinDaoModal = usePopup();

    const { daoProgress, contributorProgress, memberType, manageDaoAccess } = useProgress();

    if (!links.length) return null;

    return (
        <div className={css.nav}>
            <div className={clsx('container', css.nav_container)}>
                <div className={css.nav_list}>
                    {links.map((link) => {
                        const path = link.getHref({ daoId, accountId, currentDaoId }).split('/');
                        const checkDaoSettings = path[2] === 'settings' && path[3] === 'dao';
                        if (link.daoType && link.daoType !== daoType){
                            if(!link.subType){
                                return null;
                            }
                            else{
                                if(link.subType === 'Payments'){
                                    if(!currentAccess?.includes(AccessEnums.AccessType.MANAGE_PAYMENT)){
                                        return null;
                                    }
                                }
                            }
                        }    
                        if (currLink?.groupName === 'Workspace' && !daoId) {
                            return (
                                <React.Fragment key={link.name}>
                                    <NavLink
                                        onClick={(e) => {
                                            joinDaoModal.open();
                                            e.preventDefault();
                                        }}
                                        to={link.getHref({ daoId, accountId, currentDaoId })}
                                        className={css.nav_item}
                                        end={link.exact}
                                        data-analytics-click={`header_nav_${link.name}`}
                                    >
                                        <span>{link.name}</span>
                                        {currLink?.groupName === 'Workspace' &&
                                            memberType === 'admin' &&
                                            manageDaoAccess &&
                                            daoProgress === 4 &&
                                                link.name === 'Projects' && (
                                                    <PointAnimation className={css.point} />
                                                )
                                        }
                                    </NavLink>
                                </React.Fragment>
                            )
                        }
                        return (
                            <React.Fragment key={link.name}>
                                {link.type === 'dashboard-dash' && (
                                    <HeaderView
                                        name={link.name}
                                        href={link.getHref({ daoId, accountId, currentDaoId })}
                                        data-analytics-click={`header_nav_dashboard`}
                                    />
                                )}
                                {link.type === 'link' && !checkDaoSettings && (
                                    <NavLink
                                        to={link.getHref({ daoId, accountId, currentDaoId })}
                                        className={css.nav_item}
                                        end={link.exact}
                                        data-analytics-click={`header_nav_${link.name}`}
                                    >
                                        <span>{link.name}</span>
                                        {currLink?.groupName === 'Workspace' &&
                                            memberType === 'admin' &&
                                            manageDaoAccess &&
                                            daoProgress === 4 &&
                                                link.name === 'Projects' && (
                                                    <PointAnimation className={css.point} />
                                                )
                                        }
                                        {currLink?.groupName === 'Discovery' &&
                                            memberType === 'contributor' &&
                                            contributorProgress === 3 &&
                                                link.name === 'Contributor' && (
                                                    <PointAnimation className={css.point} />
                                                )
                                        }
                                    </NavLink>
                                )}
                                {link.type === 'link' &&
                                    checkDaoSettings &&
                                    currentAccess?.includes(AccessEnums.AccessType.MANAGE_DAO) && (
                                        <NavLink
                                            to={link.getHref({ daoId, accountId, currentDaoId })}
                                            className={css.nav_item}
                                            end={link.exact}
                                            data-analytics-click={`header_nav_${link.name}`}
                                        >
                                            <span>{link.name}</span>
                                            {currLink?.groupName === 'Workspace' &&
                                                memberType === 'admin' &&
                                                manageDaoAccess &&
                                                daoProgress === 4 &&
                                                    link.name === 'Projects' && (
                                                        <PointAnimation className={css.point} />
                                                    )
                                            }
                                            {currLink?.groupName === 'Discovery' &&
                                                memberType === 'contributor' &&
                                                contributorProgress === 3 &&
                                                    link.name === 'Contributor' && (
                                                        <PointAnimation className={css.point} />
                                                    )
                                            } 
                                        </NavLink>
                                    )}
                            </React.Fragment>
                        );
                    })}
                </div>
                {trialDashboard && (
                    <DiscordConnectButton type='new' />
                )}
                <PopupBox active={joinDaoModal.active} onClose={joinDaoModal.toggle}>
                    <JoinDaoModal onClose={joinDaoModal.close} />
                </PopupBox>
            </div>
        </div>
    );
};
