import { NotificationsModal } from 'components/@pages/notifications';
import { useClickOutside } from 'hooks/useClickOutside';
import React, { useState } from 'react';
import NotificationIcon from 'ui/SVG/Notification';
import css from './header-notifications.module.scss';

interface HeaderNotificationsProps {
    activeDao: string
}

export const HeaderNotifications: React.FC<HeaderNotificationsProps> = ({
    activeDao
}) => {
    const [active, setActive] = useState(false);
    const ref = useClickOutside<HTMLDivElement>(() => setActive(false));

    return (
        <div 
            className={css.ntf}
            ref={ref}
        >
            <button 
                // to={`/${activeDao}/notifications`} 
                className={css.ntf_btn}
                onClick={setActive.bind(null, !active)}
            >
                <NotificationIcon />
            </button>
            {active && (
                <NotificationsModal 
                    openLink={`/${activeDao}/notifications`}
                    onClose={setActive.bind(null, false)}
                />
            )}
        </div>
    );
};
