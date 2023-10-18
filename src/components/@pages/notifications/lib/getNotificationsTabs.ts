import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';

export const getNotificationsTabs = () => [
    { name: 'Actionables', value: NotificationsEnums.NotificationScope.ACT_FAST },
    { name: 'Heads Up', value: NotificationsEnums.NotificationScope.HEADS_UP },
    { name: 'Kudos', value: NotificationsEnums.NotificationScope.KUDOS },
    { name: 'Traction', value: NotificationsEnums.NotificationScope.TRACTION },
];
