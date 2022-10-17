import socket from './socket';

const connectSocket = async (memberId: string) => {
  socket.auth = { memberId };
  socket.connect();
  console.log(socket.auth);
  socket.on('memberCreated', (member) => {
    console.log(member);
  });

  socket.on('memberConnected', (member) => {
    console.log(member);
  });
  // const res = await axios.post('http://localhost:3001/login', { userId });
  return true;
};

export default connectSocket;
