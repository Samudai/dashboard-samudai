import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';
import { setNotificationSocket } from 'store/features/common/slice';
import store from 'store/store';
import { toast } from 'utils/toast';

const listenNotification = () => {
  const socket = store.getState().commonReducer.socket;
  if (socket) {
    socket.on('memberCreated', (member: any) => {
      console.log(member);
      store.dispatch(setNotificationSocket({ socket }));
    });

    socket.on('memberConnected', (member: any) => {
      console.log(member);
      store.dispatch(setNotificationSocket({ socket }));
    });

    socket.on('payment_notification', (payment: any) => {
      console.log(payment);
      toast('Attention', 5000, 'success', 'Payment Received')();
      // store.dispatch(setNotificationSocket({ socket }));
    });

    socket.on(
      NotificationsEnums.SocketEventsFromService.MEMBER_CONNECTED,
      (payment: any) => {
        console.log(payment);
        toast('Attention', 5000, 'Success', 'Member Connected')();
        // store.dispatch(setNotificationSocket({ socket }));
      }
    );

    socket.on(
      NotificationsEnums.SocketEventsFromService.REVIEW_NOTIFICATION,
      (payment: any) => {
        console.log(payment);
        toast('Attention', 5000, 'success', 'Payment Received')();
        // store.dispatch(setNotificationSocket({ socket }));
      }
    );
  }
};

export default listenNotification;
