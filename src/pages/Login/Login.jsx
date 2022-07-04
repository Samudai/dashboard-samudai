import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchUser } from '@/store/features/user/userAsync';
import './Login.scss';

const log = 'USER1_LOG';
const pass = 'USER1_PASS';

const Login = (props) => {
  const [attempt, setAttempt] = useState(0);
  const dispatch = useDispatch();

  const tryLogin = () => {

    let uLog = prompt('Login');
    let uPass = prompt('Password');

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
    const isRequestAuth = !token;
    const timeoutToken = token && (Date.now() - +token) > 86400000;
    
    if(isRequestAuth || timeoutToken) {
      setTimeout(tryLogin, 500);
    } else {
      fetchUser(dispatch);
    }
  }, [attempt]);

  return null;
};

export default Login;
