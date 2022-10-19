// Create class to interact with sockets
import { Socket, io } from 'socket.io-client';
import { getMemberId } from 'utils/utils';

export default class SocketClient {
  socket: Socket | null | undefined;

  auth() {
    if (this.socket) {
      this.socket.auth = { member_id: getMemberId() };
    }
  }

  connect() {
    this.socket = io(`${process.env.REACT_APP_NOTIFICATIONS_URL}`, {
      autoConnect: false,
    });
    console.log('socket::', this.socket);
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  emit(eventName: string, data: any) {
    if (this.socket) {
      this.socket.emit(eventName, data);
    }
  }

  on(eventName: string, func: () => void) {
    if (this.socket) {
      this.socket.on(eventName, func);
    }
  }
}
