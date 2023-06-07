import Sprite from 'components/sprite';
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Tabs from 'ui/tabs/tabs';
import { getNotificationsTabs } from '../../lib';
import { NotificationsItemMini } from '../notifications-item-mini';
import css from './notifications-modal.module.scss';

const tabs = getNotificationsTabs();

interface NotificationsModalProps {
    openLink: string;
    onClose: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
    openLink,
    onClose,
}) => {
    const [tab, setTab] = useState(tabs[0].name);

    return (
        <div className={css.root}>
            <div className={css.head}>
                <h3 className={css.head_title}>Notifications</h3>

                <div className={css.head_controls}>
                    <NavLink 
                        to={openLink} 
                        className={css.head_btn}
                        onClick={onClose}
                    >
                        <Sprite url="/img/sprite.svg#maximize" />
                    </NavLink>

                    <button 
                        className={css.head_btn}
                        onClick={onClose}
                    >
                        <Sprite url="/img/sprite.svg#cross-box" />
                    </button>
                </div>
            </div>

            <div className={css.row}>
                <Tabs 
                    className={css.tabs}
                    activeTab={tab}
                    tabs={tabs}
                    onChange={tab => setTab(tab.name)}
                />

                <button className={css.settingsBtn}>
                    <Sprite url="/img/sprite.svg#gear" />
                </button>
            </div>

            <ul className={css.list}>
                <li 
                    className={css.list_item}
                >
                    <NotificationsItemMini 
                        type="not-8"
                        date='2023-05-24T00:42:36.224Z'
                        title='New task task name created by user name - Get started now!'
                        user={{
                            name: 'dsadas',
                            profile_picture: '/img/icons/user-4.png'
                        }}
                        text='Fund Protocol Guild 1-year vesting contract with 10 ETH'
                        onAccept={() => {}}
                        onDelete={() => {}}
                        tags={['Task', 'Project']}
                    />
                </li>
                {[1,2].map((index) => (
                    <li 
                        className={css.list_item}
                        key={index}
                    >
                        <NotificationsItemMini 
                            type="not-9"
                            date='2023-05-24T00:42:36.224Z'
                            title='New task task name created by user name - Get started now!'
                            user={{
                                name: 'dsadas',
                                profile_picture: '/img/icons/user-4.png'
                            }}
                            tags={['Task', 'Project']}
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}