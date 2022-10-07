import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { changeJwt } from 'store/features/common/slice';
import { useNotionAuthMutation } from 'store/services/Login/login';
import store from 'store/store';

function GCal() {
  const [searchParams] = useSearchParams();
  const [notionAuth] = useNotionAuthMutation();
  const code = searchParams.get('code');
  const localData = localStorage.getItem('signUp');
  const storedData = !!localData ? JSON.parse(localData) : null;
  const member_id = storedData?.member_id;
  useEffect(() => {
    const localData = localStorage.getItem('signUp');
    let storedData = JSON.parse(localData!);
    const jwt = localStorage.getItem('jwt');
    store.dispatch(changeJwt({ jwt: jwt! }));
    localStorage.setItem('discordId', 'true');
    localStorage.setItem('discord', 'true');
    localStorage.setItem('signUp', JSON.stringify(storedData));
    localStorage.setItem('jwt', jwt!);
  }, []);

  // useEffect(() => {
  //   notionAuth({
  //     code: code || '',
  //     member_id: member_id,
  //     redirectUri: 'http://localhost:3000/gcal',
  //   })
  //     .then((res) => {
  //       localStorage.setItem('google calendar', 'true');
  //       window.opener = null;
  //       window.open('', '_self');
  //       window.close();
  //     })
  //     .catch((err) => {
  //       console.error(err);
  //     });
  // }, [code]);
  return <div></div>;
}

export default GCal;
