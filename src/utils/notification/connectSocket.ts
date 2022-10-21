import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';
import { setNotificationSocket } from 'store/features/common/slice';
import store from 'store/store';
import { toast } from 'utils/toast';
import socket from './socket';


const connectSocket = async (memberId: string) => {
  socket.auth = { memberId };
  socket.connect();
  console.log(socket.auth);
  store.dispatch(setNotificationSocket({ socket }));
  // store.dispatch({ type: 'socket/connect' });
  // const res = await axios.post('http://localhost:3001/login', { userId });
  return true;
};

export default connectSocket;