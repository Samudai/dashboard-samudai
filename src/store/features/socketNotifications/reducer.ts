import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';

// Here can be any dispatch to open a connection
const INIT_KEY = 'socket/connect';

interface SocketMiddlewareParams {}

export const socketMiddleware = (socket: any) => {
  return (params: SocketMiddlewareParams) => (next: any) => (action: any) => {
    const { type, payload } = action;

    if (type === INIT_KEY) {
      socket.auth();
      console.log('connect', socket.connect());
      console.log('socket:', socket);
      socket.on('user/connect', (socketIds: any) => {
        socket.emit('sync', socketIds);
      });

      socket.on('user', (member: any) => {
        console.log(member);
        // store.dispatch(setNotificationSocket({ socket }));
      });

      socket.on('memberCreated', (member: any) => {
        console.log(member);
        // store.dispatch(setNotificationSocket({ socket }));
      });

      socket.on('memberConnected', (member: any) => {
        console.log(member);
        // store.dispatch(setNotificationSocket({ socket }));
      });

      socket.on('payment_notification', (payment: any) => {
        console.log(payment);
        toast('Attention', 5000, 'success', 'Payment Received')();
        // store.dispatch(setNotificationSocket({ socket }));
      });
      // Example ON
      socket.on('user/connect', (socketIds: any) => {
        socket.emit('sync', socketIds);
      });
    }

    switch (type) {
      // Example EMIT

      case 'socket/connect': {
        console.log('in socket connect');

        socket.auth();
        socket.connect();
        socket.on('user/connect', (socketIds: any) => {
          socket.emit('sync', socketIds);
        });

        socket.on('user', (member: any) => {
          console.log(member);
          // store.dispatch(setNotificationSocket({ socket }));
        });

        socket.on('memberCreated', (member: any) => {
          console.log(member);
          // store.dispatch(setNotificationSocket({ socket }));
        });

        socket.on('memberConnected', (member: any) => {
          console.log(member);
          // store.dispatch(setNotificationSocket({ socket }));
        });

        socket.on('payment_notification', (payment: any) => {
          console.log(payment);
          toast('Attention', 5000, 'success', 'Payment Received')();
          // store.dispatch(setNotificationSocket({ socket }));
        });
        // Example ON
        socket.on('user/connect', (socketIds: any) => {
          socket.emit('sync', socketIds);
        });
        break;
      }

      case 'user/disconnect': {
        socket.emit('joinRoom', payload.room);
        break;
      }

      case 'socket/emit': {
        console.log('in socket/emit', payload);
        socket.emit(payload.event, payload.data);
        break;
      }

      default:
        break;
    }

    return next(action);
  };
};
