import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { userLogin } from '@/store/features/user/userSlice';
import './Login.scss';

const log = "USER1_LOG";
const pass = "USER1_PASS";

const Login = (props) => {
  const [attempt, setAttempt] = useState(0);
  const dispatch = useDispatch();

  const tryLogin = () => {
    let uLog = prompt("Login");
    let uPass = prompt("Password");

    if(uLog.trim() === log && uPass.trim() === pass) {
      dispatch(userLogin());
    } else {
      alert("Not valid data");
      setAttempt(attempt + 1);
    }
  }

  useEffect(() => {
    // setTimeout(tryLogin, 500);
    dispatch(userLogin({ 
      img: './mockup/img/header-avatar.png',
      balance: {
        btc: 0.5896645219248219
      } 
    }));
  }, [attempt]);

  return null;
}

export default Login;