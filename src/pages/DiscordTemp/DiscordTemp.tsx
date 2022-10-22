import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDiscordMutation } from 'store/services/Login/login';
import { discordRequest } from 'store/services/Login/model';
import Loader from "components/Loader/Loader";
import styles from 'styles/pages/pipeline-form.module.scss';
import { toast } from "utils/toast";


function DiscordTemp() {
  const [discordUpdate] = useDiscordMutation();
  const navigate = useNavigate();
  const jwt = localStorage.getItem('jwt');
  useEffect(() => {
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const [accessToken, tokenType] = [
      fragment.get('access_token'),
      fragment.get('token_type'),
    ];
    if (!!tokenType) {
      axios
        .get('https://discord.com/api/users/@me', {
          headers: {
            authorization: `${tokenType} ${accessToken}`,
          },
        })
        .then(({ data: response }) => {
          const localData = localStorage.getItem('signUp');
          console.log('localData', localData);
          let storedData = !!localData
            ? { ...JSON.parse(localData), discord: response }
            : navigate('/signup');
          console.log(storedData);
          localStorage.setItem('signUp', JSON.stringify(storedData));
          const temp = { ...response };
          temp.discord_user_id = temp.id;
          delete temp.id;
          const payload = {
            discord: temp,
            memberId: storedData.member_id,
          } as unknown as discordRequest;
          discordUpdate(payload)
            .unwrap()
            .then((res) => {
              console.log(res);
              localStorage.setItem('discordId', 'true');
              localStorage.setItem('discord', 'true');
              localStorage.setItem('signUp', JSON.stringify(storedData));
              localStorage.setItem('jwt', jwt!);
              window.opener = null;
              window.open('', '_self');
              window.close();
            });
        })
        .catch((err) => {
         console.log(err);
         // window.opener = null;
         // window.open('', '_self');
         // window.close();
         toast(
           'Failure',
           10000,
           'Failed to connect notion, please close this tab and retry again',
           ''
         )();
        });
    }
  }, []);
  return (
    <div className={styles.root}>
      <Loader />
    </div>
  );
}

export default DiscordTemp;