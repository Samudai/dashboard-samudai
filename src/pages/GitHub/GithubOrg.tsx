import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGithubOrgMutation } from 'store/services/Login/login';

const GithubOrg = () => {
  const [searchParams] = useSearchParams();
  alert();
  const code = searchParams.get('code');
  const installationId = searchParams.get('installation_id');
  const setupAction = searchParams.get('setup_action');
  const state = searchParams.get('state');
  const [gitHubUser] = useGithubOrgMutation();
  const localData = localStorage.getItem('signUp');
  const storedData = !!localData ? JSON.parse(localData) : null;
  const member_id = storedData?.member_id;
  alert();
  useEffect(() => {
    gitHubUser({
      code: code || '',
      member_id: member_id,
      redirectUri: 'http://localhost:3000/githuborg',
      installation_id: installationId || '',
      setup_action: setupAction || '',
      state: state || '',
    })
      .then((res) => {
        alert(JSON.stringify(res));
        console.log(res);
        localStorage.setItem('github', 'true');
        window.opener = null;
        window.open('', '_self');
        window.close();
      })
      .catch((err) => {
        alert(JSON.stringify(err));
        console.error(err);
      });
  }, []);
  return <div></div>;
};

export default GithubOrg;
