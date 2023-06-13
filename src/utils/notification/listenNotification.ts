import { NotificationsEnums, WebNotification } from '@samudai_xyz/gateway-consumer-types';
import { setNotificationSocket } from 'store/features/common/slice';
import store from 'store/store';
import { toast } from 'utils/toast';
import { EVENTS } from '@pushprotocol/socket';
import { useTypedDispatch } from 'hooks/useStore';
import { setReloadChats } from 'store/features/messages/slice';

const listenNotification = () => {
  const socket = store.getState().commonReducer.socket;
  const provider = store.getState().commonReducer.provider;

  if (socket) {
    socket.on(NotificationsEnums.SocketEventsFromService.HEADS_UP, (notification: WebNotification) => {
      if (notification.notificationContent.popup) {
        toast('Attention', 5000, notification.notificationContent.notificationBody, '')();
      }
    });

    socket.on(NotificationsEnums.SocketEventsFromService.ACT_FAST, (notification: WebNotification) => {
      if (notification.notificationContent.popup) {
        toast('Attention', 5000, notification.notificationContent.notificationBody, '')();
      }
    });
    
    socket.on(NotificationsEnums.SocketEventsFromService.KUDOS, (notification: WebNotification) => {
      if (notification.notificationContent.popup) {
        toast('Attention', 5000, notification.notificationContent.notificationBody, '')();
      }
    });

    socket.on(NotificationsEnums.SocketEventsFromService.TRACTION, (notification: WebNotification) => {
      if (notification.notificationContent.popup) {
        toast('Attention', 5000, notification.notificationContent.notificationBody, '')();
      }
    });

    socket.on(NotificationsEnums.SocketEventsFromService.MEMBER_CONNECTED, (notification: WebNotification) => {
      console.log(notification);
      store.dispatch(setNotificationSocket({ socket }));
    });
  }
};

export const listenPushNotification = () => {
  const pushSDKSocket = store.getState().commonReducer.pushSDKSocket;
  
  if (pushSDKSocket) {
    pushSDKSocket.on(EVENTS.CHAT_RECEIVED_MESSAGE, (message: any) => {
      if (message?.messageOrigin !== 'self') {
        store.dispatch(setReloadChats(true));
        toast(
          'Success',
          5000,
          'New message received', ''
        )();
      }
    });
  }
};

export default listenNotification;