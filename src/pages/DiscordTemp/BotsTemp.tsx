import React, { useEffect } from 'react';
import { changeJwt } from 'store/features/common/slice';
import { changeDiscordLoader } from 'store/features/common/slice';
import store from 'store/store';
import { useTypedDispatch } from 'hooks/useStore';
import Loader from 'components/Loader/Loader';
import styles from 'styles/pages/pipeline-form.module.scss';

function BotsTemp() {
  const dispatch = useTypedDispatch();
  useEffect(() => {
    const localData = localStorage.getItem('signUp');
    let storedData = JSON.parse(localData!);
    const jwt = localStorage.getItem('jwt');
    store.dispatch(changeJwt({ jwt: jwt! }));
    localStorage.setItem('discordId', 'true');
    localStorage.setItem('discord bot', 'true');
    localStorage.setItem('discord', 'true');
    localStorage.setItem('signUp', JSON.stringify(storedData));
    localStorage.setItem('jwt', jwt!);
    window.opener = null;
    window.open('', '_self');
    window.close();
  }, []);
  return (
    <div className={styles.root}>
      <Loader />
    </div>
  );
}

export default BotsTemp;
