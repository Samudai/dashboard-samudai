import Sprite from 'components/sprite';
import React, { useEffect, useMemo, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Tabs from 'ui/tabs/tabs';
import { getNotificationsTabs } from '../../lib';
import { NotificationsItemMini } from '../notifications-item-mini';
import css from './notifications-modal.module.scss';
import { useLazyFetchNotificationsQuery } from 'store/services/Notifications/Notifications';
import { WebNotification } from '@samudai_xyz/gateway-consumer-types';
import { getMemberId } from 'utils/utils';
import { NotificationScope } from '@samudai_xyz/gateway-consumer-types/dist/types/notifications/enums';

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
    const [notifications, setNotifications] = useState<WebNotification[]>([]);

    const [getNotifications] = useLazyFetchNotificationsQuery();
    const navigate = useNavigate();

    const currNotifications = useMemo(() => {
        const currIndex = tabs.find(item => item.name === tab)?.value;
        const sortedList = [...notifications].sort((a, b) => b.timestamp - a.timestamp);
        return sortedList.filter((notification) => notification.scope === currIndex);
    }, [notifications, tab])

    useEffect(() => {
        getNotifications(getMemberId())
            .unwrap()
            .then((res) => {
                setNotifications(res.data || [])
            })
    }, [])

    const tabsList = useMemo(() => {

        const items: { 
            name: string;
            value: NotificationScope;
            count?: number; 
        }[] = [...tabs.map(tab => ({...tab, count: 0}))];

        return items.map(item => {
            for(let not of notifications) {
                item.count = (item.count || 0) + (not.scope === item.value ? 1 : 0)
            }
            return item;
        })
    }, [notifications, tabs]);

    console.log(currNotifications)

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
                    tabs={tabsList}
                    onChange={tab => setTab(tab.name)}
                />

                {/* <button className={css.settingsBtn}>
                    <Sprite url="/img/sprite.svg#gear" />
                </button> */}
            </div>

            <ul className={css.list}>
                {[...currNotifications].map((notification, index) => (
                    <li 
                        className={css.list_item}
                        key={index}
                        onClick={() => 
                            !!notification.notificationContent.metaData?.redirect_link
                            && navigate(notification.notificationContent.metaData?.redirect_link)
                        }
                    >
                        <NotificationsItemMini 
                            type="not-9"
                            date={new Date(notification.timestamp).toISOString()}
                            title={notification.notificationContent.notificationBody}
                            user={notification.notificationContent.metaData?.member}
                            tags={notification.notificationContent.tags}
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}