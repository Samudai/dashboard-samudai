import { useEffect, useState } from 'react';
import { useTypedDispatch } from 'hooks/useStore';
import { fetchUser } from 'store/features/user/async';
import './Login.scss';

const log = 'USER1_LOG';
const pass = 'USER1_PASS';

const Login: React.FC = () => {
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
    setTimeout(tryLogin, 500);
  }, [attempt]);

  return null;
};

export default Login;
