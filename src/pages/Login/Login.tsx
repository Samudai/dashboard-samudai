import { useEffect, useState } from 'react';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { fetchUser } from 'store/features/user/async';
import './Login.scss';
import { selectUser } from 'store/features/user/slice';

const log = 'USER1_LOG';
const pass = 'USER1_PASS';

const Login: React.FC = () => {
  const user = useTypedSelector(selectUser);
  const [attempt, setAttempt] = useState<number>(0);
  const dispatch = useTypedDispatch();

  const tryLogin = () => {
    let uLog = prompt('Login') || '';
    let uPass = prompt('Password') || '';

    if (uLog.trim() === log && uPass.trim() === pass) {
      localStorage.setItem('token', Date.now().toString());
      dispatch(fetchUser());
      console.log("FETCHING", localStorage.getItem('token'));
    } else {
      alert('Not valid data');
      setAttempt(attempt + 1);
    }
  };

  console.log('UZ', user)

  useEffect(() => {
    setTimeout(tryLogin, 500);
  }, [attempt]);

  return null;
};

export default Login;
