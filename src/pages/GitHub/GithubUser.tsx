import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { changeJwt } from 'store/features/common/slice';
import { useGithubUserMutation } from 'store/services/Login/login';
import store from 'store/store';


const GithubUser = () => {
  const [searchParams] = useSearchParams();
  const code = searchParams.get('code');
  const [gitHubUser] = useGithubUserMutation();
  const localData = localStorage.getItem('signUp');
  const storedData = !!localData ? JSON.parse(localData) : null;
  const member_id = storedData?.member_id;
  useEffect(() => {
    gitHubUser({
      code: code || '',
      member_id: member_id,
      redirectUri: 'http://localhost:3000/githubuser',
    })
      .then((res) => {
        console.log(res);
        localStorage.setItem('github', 'true');
        const localData = localStorage.getItem('signUp');
        let storedData = JSON.parse(localData!);
        const jwt = localStorage.getItem('jwt');
        store.dispatch(changeJwt({ jwt: jwt! }));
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
        window.opener = null;
        window.open('', '_self');
        window.close();
      });
  }, []);
  return <div></div>;
};

export default GithubUser;