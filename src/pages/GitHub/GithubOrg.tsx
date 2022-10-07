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

  useEffect(() => {
    gitHubUser({
      code: code || '',
      dao_id: activeDAO,
      redirectUri: 'http://localhost:3000/githuborg',
      installation_id: installationId || '',
      setup_action: setupAction || '',
      state: state || '',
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
      });
  }, []);
  return <div></div>;
};

export default GithubOrg;
