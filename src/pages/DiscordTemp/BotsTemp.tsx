import { useEffect } from 'react';
import { changeJwt } from 'store/features/common/slice';
import store from 'store/store';
import { useTypedDispatch } from 'hooks/useStore';
import Loader from 'components/Loader/Loader';
import styles from 'styles/pages/pipeline-form.module.scss';
import { useLinkDiscordBotMutation } from 'store/services/Dao/dao';
import { toast } from 'utils/toast';

function BotsTemp() {
    const dispatch = useTypedDispatch();
    const [linkDiscord] = useLinkDiscordBotMutation();
    const daoId = localStorage.getItem('discordbot_link_id');
    const guildId = localStorage.getItem('discordbot_guild_id');
    useEffect(() => {
        linkDiscord({ daoId: daoId!, guildId: guildId! })
            .then((res) => {
                toast('Success', 5000, 'Discord server connected successfully.', '')();
                const localData = localStorage.getItem('signUp');
                const storedData = JSON.parse(localData!);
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
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);
    return (
        <div className={styles.root}>
            <Loader />
        </div>
    );
}

export default BotsTemp;
