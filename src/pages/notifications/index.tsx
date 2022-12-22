import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { NotificationsEnums, WebNotification } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { changePaymentsData, changeReviewsData } from 'store/features/common/slice';
import { useLazyFetchNotificationsQuery } from 'store/services/Notifications/Notifications';
import { useTypedDispatch } from 'hooks/useStore';
import useTabs from 'hooks/useTabs';
import Header from 'components/Header/Header';
import { NfInfo, NfList } from 'components/notifications/elements';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import styles from 'styles/pages/notifications.module.scss';

const Tabs = {
  General: 'general',
  Payments: '',
  // Messages: 'messages',
};

const Notifications = () => {
  const { activeTab, navigate } = useTabs(Tabs);
  const dispatch = useTypedDispatch();

  const [getNotifications] = useLazyFetchNotificationsQuery();
  const [paymentData, setPaymentData] = useState<WebNotification[]>(
    [] as WebNotification[]
  );
  const [reviewsData, setReviewsData] = useState<WebNotification[]>(
    [] as WebNotification[]
  );
  useEffect(() => {
    const fun = async () => {
      try {
        const res = await getNotifications(getMemberId()).unwrap();
        setPaymentData(
          [...(res?.data || [])]
            ?.reverse()
            ?.filter(
              (item) => item.scope === NotificationsEnums.NotificationScope.PAYMENT
            ) || ([] as WebNotification[])
        );
        setReviewsData(
          [...(res?.data || [])]
            ?.reverse()
            ?.filter(
              (item) => item.scope === NotificationsEnums.NotificationScope.REVIEWS
            ) || ([] as WebNotification[])
        );
        dispatch(changeReviewsData({ reviewsData: reviewsData }));
        dispatch(changePaymentsData({ paymentsData: paymentData }));
        console.log('res', res);
        console.log('payment:', paymentData);
        console.log('reviews:', reviewsData);
      } catch (err) {
        toast('Failure', 5000, 'Unable to fetch notifications', 'Please retry')();
      }
    };
    fun();
  }, []);

  return (
    <div className={styles.root}>
      <Header hello />
      <div className={clsx(styles.container, 'container')}>
        <header className={styles.head}>
          <TabNavigation className={styles.navigation}>
            {Object.values(Tabs).map((tab) => (
              <TabNavigation.Button
                className={styles.navigationTab}
                active={tab === activeTab}
                onClick={() => navigate(tab)}
              >
                <span>{tab || 'payments'}</span>
              </TabNavigation.Button>
            ))}
          </TabNavigation>
        </header>
        <div className={styles.info}>
          <NfInfo />
        </div>
        {
        // paymentData.length > 0 && 
        activeTab !== 'general' && (
          <NfList className={styles.body}>
            <Outlet />
          </NfList>
        )}
        {
          // reviewsData.length > 0 &&
          activeTab === 'general' && (
            <NfList className={styles.body}>
              <Outlet />
            </NfList>
          )
        }
      </div>
    </div>
  );
};

export default Notifications;
