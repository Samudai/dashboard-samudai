import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGithubUserMutation } from 'store/services/Login/login';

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

export default GithubUser;
