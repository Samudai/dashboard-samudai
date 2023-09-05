import styles from 'styles/pages/pipeline-form.module.scss';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getMemberId } from 'utils/utils';
import Loader from 'components/Loader/Loader';
import { toast } from 'utils/toast';
import { useEffect } from 'react';
import { useAddTelegramMutation } from 'store/services/Settings/settings'
import { Telegram } from 'store/services/Settings/model';

require('dotenv').config();

function TelegramTemp() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [telegramAuth] = useAddTelegramMutation();

    useEffect(() => {

        const chat_id = searchParams.get('id');
        const first_name = searchParams.get('first_name');
        const last_name = searchParams.get('last_name');
        const username = searchParams.get('username')


        console.log('data', chat_id, username, first_name, last_name);


        window.opener = null;
        window.open('', '_self');

        if (!!chat_id) {
            const payload = {
                member_id: getMemberId,
                chat_id,
                username,
                first_name,
                last_name,
            } as unknown as Telegram;

            telegramAuth(payload)
                .unwrap()
                .then((res: any) => {
                    console.log(res);
                    toast(
                        'Success',
                        10000,
                        'Telegram Connected Successfully',
                        ''
                    )();
                    window.opener = null;
                    window.open('', '_self');
                    // window.close();

                })
                .catch((err) => {
                    console.error(err);
                    toast(
                        'Failure',
                        10000,
                        'Failed to link discord, please close this tab and retry again',
                        ''
                    )();
                    setTimeout(() => {
                        window.opener = null;
                        window.open('', '_self');
                        // window.close();
                    }, 10000);
                });
        }
    }, []);
    return (
        <div className={styles.root}>
            <Loader />
        </div>
    );
}

export default TelegramTemp;