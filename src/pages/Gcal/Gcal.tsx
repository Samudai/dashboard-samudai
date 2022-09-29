import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useNotionAuthMutation } from 'store/services/Login/login';

function GCal() {
  alert();
  const [searchParams] = useSearchParams();
  alert();
  const [notionAuth] = useNotionAuthMutation();
  const code = searchParams.get('code');
  const localData = localStorage.getItem('signUp');
  const storedData = !!localData ? JSON.parse(localData) : null;
  const member_id = storedData?.member_id;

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
