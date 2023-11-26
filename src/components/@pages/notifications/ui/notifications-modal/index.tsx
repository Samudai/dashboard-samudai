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
import { NewNotificationScope } from '@samudai_xyz/gateway-consumer-types/dist/types/notifications/enums';
import {
    useLazyGetConnectionsByReceiverIdQuery,
    useUpdateConnectionMutation,
} from 'store/services/userProfile/userProfile';
import { MembersEnums } from '@samudai_xyz/gateway-consumer-types';
import { toast } from 'utils/toast';

const tabs = getNotificationsTabs();

interface NotificationsModalProps {
    openLink: string;
    onClose: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({ openLink, onClose }) => {
    const [tab, setTab] = useState(tabs[0].name);
    const [notifications, setNotifications] = useState<WebNotification[]>([]);
    const memberId = getMemberId();
    const [getNotifications] = useLazyFetchNotificationsQuery();
    const navigate = useNavigate();
    const [updateConnection] = useUpdateConnectionMutation();
    const [acceptConnectionReq, setAcceptConnectionReq] = useState(true);

    const [getRequests] = useLazyGetConnectionsByReceiverIdQuery();
    const [connectionRequests, setConnectionRequests] = useState([]);

    const [currNotifications, readNotifications, unreadNotifications] = useMemo(() => {
        const currIndex = tabs.find((item) => item.name === tab)?.value;
        const sortedList = [...notifications].sort((a, b) => b.timestamp - a.timestamp);
        const allnotification = sortedList.filter(
            (notification) => notification.scope === currIndex
        );

        const unreadNotifications: any = [];
        const readNotifications: any = [];

        allnotification.map((notification) => {
            if (notification.read === true) {
                readNotifications.push(notification);
            } else {
                unreadNotifications.push(notification);
            }
        });

        return [allnotification, readNotifications, unreadNotifications];
    }, [notifications, tab]);

    useEffect(() => {
        getNotifications(memberId)
            .unwrap()
            .then((res) => {
                setNotifications(res.data || []);
            });
    }, []);

    const tabsList = useMemo(() => {
        const items: {
            name: string;
            value: NewNotificationScope;
            count?: number;
        }[] = [...tabs.map((tab) => ({ ...tab, count: 0 }))];

        return items.map((item) => {
            if (item.value != 2) {
                for (const not of notifications) {
                    item.count =
                        (item.count || 0) +
                        (not.scope === item.value && not.read === false ? 1 : 0);
                }
            } else {
                for (const not of notifications) {
                    const connectionRequest = connectionRequests.find(
                        (x: any) =>
                            x.member_id === not.notificationContent.metaData?.member.member_id
                    );
                    item.count =
                        (item.count || 0) + (not.scope === item.value && connectionRequest ? 1 : 0);
                }
            }
            return item;
        });
    }, [connectionRequests, notifications, tabs]);

    useEffect(() => {
        getRequests(memberId)
            .unwrap()
            .then((res: any) => {
                setConnectionRequests(res.data.connections || []);
            });
    }, [memberId]);

    const acceptConnection = async (id: string) => {
        const payload = {
            connection: {
                sender_id: id,
                receiver_id: getMemberId(),
                status: MembersEnums.InviteStatus.ACCEPTED,
            },
        };

        await updateConnection(payload)
            .unwrap()
            .then(() => {
                toast('Success', 5000, 'Request accepted', '')();
                setAcceptConnectionReq(false);
                tabsList[2].count!--;
            })
            .catch((err) => {
                toast('Failure', 5000, 'Failed to accept request', '')();
            });
    };

    return (
        <div className={css.root}>
            <div className={css.head}>
                <h3 className={css.head_title}>Notifications</h3>

                <div className={css.head_controls}>
                    <NavLink to={openLink} className={css.head_btn} onClick={onClose}>
                        <Sprite url="/img/sprite.svg#maximize" />
                    </NavLink>

                    <button className={css.head_btn} onClick={onClose}>
                        <Sprite url="/img/sprite.svg#cross-box" />
                    </button>
                </div>
            </div>

            <div className={css.row}>
                <Tabs
                    className={css.tabs}
                    activeTab={tab}
                    tabs={tabsList}
                    onChange={(tab) => setTab(tab.name)}
                />

                {/* <button className={css.settingsBtn}>
                    <Sprite url="/img/sprite.svg#gear" />
                </button> */}
            </div>

            {tab != tabs[2].name && (
                <ul className={css.list}>
                    {unreadNotifications.length && <span className={css.subhead_text}>UNREAD</span>}
                    {[...unreadNotifications].map((notification, index) => (
                        <li
                            className={css.list_item}
                            key={index}
                            onClick={() =>
                                !!notification.notificationContent.metaData?.redirect_link &&
                                navigate(notification.notificationContent.metaData?.redirect_link)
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
                    {readNotifications.length && <span className={css.subhead_text}>READ</span>}
                    {[...readNotifications].map((notification, index) => (
                        <li
                            className={css.list_item}
                            key={index}
                            onClick={() =>
                                !!notification.notificationContent.metaData?.redirect_link &&
                                navigate(notification.notificationContent.metaData?.redirect_link)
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
            )}
            {tab === tabs[2].name && (
                <ul className={css.list}>
                    {[...currNotifications].map((notification, index) => {
                        const connectionRequest = connectionRequests.find(
                            (x: any) =>
                                x.member_id ===
                                notification.notificationContent.metaData?.member.member_id
                        );

                        return (
                            acceptConnectionReq &&
                            connectionRequest && (
                                <li
                                    className={css.list_item}
                                    key={index}
                                    onClick={() =>
                                        !!notification.notificationContent.metaData?.member &&
                                        navigate(
                                            `/${notification.notificationContent.metaData?.member.member_id}/profile`
                                        )
                                    }
                                >
                                    <NotificationsItemMini
                                        type="not-10"
                                        date={new Date(notification.timestamp).toISOString()}
                                        title={notification.notificationContent.notificationBody}
                                        user={notification.notificationContent.metaData?.member}
                                        tags={notification.notificationContent.tags}
                                        onAccept={() => {
                                            acceptConnection(
                                                notification.notificationContent.metaData?.member
                                                    .member_id
                                            );
                                        }}
                                    />
                                </li>
                            )
                        );
                    })}
                </ul>
            )}
        </div>
    );
};
