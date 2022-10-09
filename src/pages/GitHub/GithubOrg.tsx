import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { changeJwt, selectActiveDao } from 'store/features/common/slice';
import { useGithubOrgMutation } from 'store/services/Login/login';
import store from 'store/store';
import { useTypedSelector } from 'hooks/useStore';

const GithubOrg = () => {
  const [searchParams] = useSearchParams();

  const code = searchParams.get('code');
  const installationId = searchParams.get('installation_id');
  const setupAction = searchParams.get('setup_action');
  const state = searchParams.get('state');
  const [gitHubUser] = useGithubOrgMutation();
  const activeDAO = useTypedSelector(selectActiveDao);
  const jwt = localStorage.getItem('jwt');
  store.dispatch(changeJwt({ jwt: jwt! }));
  alert();
  useEffect(() => {
    gitHubUser({
      code: code || '',
      dao_id: localStorage.getItem('active') || '',
      redirectUri: 'http://localhost:3000/githuborg',
      installation_id: Number(installationId),
      setup_action: setupAction || '',
      state: state || '',
    })
      .unwrap()
      .then((res) => {
        console.log(res);
        localStorage.setItem('githuborg', 'true');
        const localData = localStorage.getItem('signUp');
        let storedData = JSON.parse(localData!);
        const jwt = localStorage.getItem('jwt');
        store.dispatch(changeJwt({ jwt: jwt! }));
        localStorage.setItem('discordId', 'true');
        localStorage.setItem('discord', 'true');
        localStorage.setItem('signUp', JSON.stringify(storedData));
        localStorage.setItem('jwt', jwt!);
        localStorage.removeItem('active');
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

export default GithubOrg;
