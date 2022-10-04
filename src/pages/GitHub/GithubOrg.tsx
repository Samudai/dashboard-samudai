import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { selectActiveDao } from 'store/features/common/slice';
import { useGithubOrgMutation } from 'store/services/Login/login';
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
