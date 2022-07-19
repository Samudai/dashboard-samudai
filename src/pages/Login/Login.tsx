import { useEffect, useState } from 'react';
import { useTypedDispatch } from 'hooks/useStore';
import { fetchUser } from 'root/store/features/user/userAsync';
import { formatTimeFromString } from 'root/utils/format';
import './Login.scss';

const log = 'USER1_LOG';
const pass = 'USER1_PASS';

const Login = () => {
  const [attempt, setAttempt] = useState<number>(0);
  const dispatch = useTypedDispatch();

  const tryLogin = () => {
    let uLog = prompt('Login') || '';
    let uPass = prompt('Password') || '';

    if (uLog.trim() === log && uPass.trim() === pass) {
      localStorage.setItem('token', Date.now().toString());
      fetchUser(dispatch);
    } else {
      alert('Not valid data');
      setAttempt(attempt + 1);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const isTimeoutToken = token && Date.now() - +token > formatTimeFromString('3d');
    const isRequestAuth = !token;

    if (isRequestAuth || isTimeoutToken) {
      setTimeout(tryLogin, 500);
    } else {
      fetchUser(dispatch);
    }
  }, [attempt]);

  return null;
};

export default Login;
