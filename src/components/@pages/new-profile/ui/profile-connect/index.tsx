import React from 'react';
import { useConnect } from '../../lib/hooks';
import Sprite from 'components/sprite';
import Button from 'ui/@buttons/Button/Button';
import css from './profile-connect.module.scss';

interface ProfileConnectProps {
    subdomain: string | null;
    code: string | null;
    count: number;
}

export const ProfileConnect: React.FC<ProfileConnectProps> = (props) => {
    const { 
        showConnect, 
        connect, 
        status,
        handleConnect, 
    } = useConnect();

    const connectInProccess = status === 'pending' || status === 'accepted';

    return (
        <>
            {showConnect && !connect && (
                <Button
                    onClick={handleConnect}
                    className={css.connect_btn}
                    style={{
                        cursor: connectInProccess ? 'default' : '',
                        opacity: connectInProccess ? 0.5 : '',
                    }}
                    color="green"
                >
                    <Sprite url="/img/sprite.svg#profile-add" />
                    <span>
                        {
                            status === 'pending'
                                ? 'Pending'
                                : status === 'accepted'
                                ? 'Connected'
                                : status === 'declined'
                                ? 'Connect'
                                : 'Connect' //conenction status === 'revoked'
                        }
                    </span>
                </Button>
            )}
            {showConnect && connect && (
                <Button 
                    className={css.sent_btn} 
                    color="transparent"
                >
                    <Sprite url="/img/sprite.svg#profile-add" />
                    <span>Request Sent</span>
                </Button>
            )}
        </>
    );
};
