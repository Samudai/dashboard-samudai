import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { changeJwt, changeNotion } from 'store/features/common/slice';
import { useNotionAuthMutation } from 'store/services/Login/login';
import store from 'store/store';

function Notion() {
  const [searchParams] = useSearchParams();
  const [notionAuth] = useNotionAuthMutation();
  const code = searchParams.get('code');
  const localData = localStorage.getItem('signUp');
  const storedData = !!localData ? JSON.parse(localData) : null;
  const member_id = storedData?.member_id;

  useEffect(() => {
    notionAuth({
      code: code || '',
      member_id: member_id,
      redirectUri: 'http://localhost:3000/notion',
    })
      .then((res) => {
        localStorage.setItem('notion', 'true');
        const localData = localStorage.getItem('signUp');
        let storedData = JSON.parse(localData!);
        const jwt = localStorage.getItem('jwt');
        store.dispatch(changeJwt({ jwt: jwt! }));
        store.dispatch(changeNotion({ notion: true }));
        localStorage.setItem('discordId', 'true');
        localStorage.setItem('discord', 'true');
        localStorage.setItem('signUp', JSON.stringify(storedData));
        localStorage.setItem('jwt', jwt!);
        window.opener = null;
        window.open('', '_self');
        window.close();
      })
      .catch((err) => {
        console.error(err);
      });
  }, [code]);
  return <div></div>;
}

export default Notion;
