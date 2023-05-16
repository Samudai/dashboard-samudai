import React, { useEffect, useState } from 'react';
import Popup from 'components/@popups/components/Popup/Popup';
import CloseButton from 'ui/@buttons/Close/Close';
import css from './jobs-chat.module.scss';
import { Chat } from 'components/tasks-board/ui/chat';
import { IMember } from '@samudai_xyz/gateway-consumer-types/dist/types/project/types';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { ENV } from '@pushprotocol/restapi/src/lib/constants';
import { selectAccount } from 'store/features/common/slice';
import * as PushAPI from '@pushprotocol/restapi';
import store from 'store/store';
import { changeChatKey, selectChatKey } from 'store/features/chats/slice';

interface JobsChatProps {
    member: IMember;
    onClose?: () => void;
}

export const JobsChat: React.FC<JobsChatProps> = ({ member, onClose }) => {
    const [pgpDecryptedKey, setPgpDecryptedKey] = useState<string>('');

    const dispatch = useTypedDispatch();
    const provider = store.getState().commonReducer.provider;
    const _signer = provider?.getSigner();
    const account = useTypedSelector(selectAccount);
    const pgpDecryptedPvtKey = useTypedSelector(selectChatKey);

    const initializePush = async (wallet: string) => {
        const user = await PushAPI.user.get({
            account: `eip155:${wallet}`,
            env: ENV.PROD,
        });
        let newUser: PushAPI.IUser = {} as PushAPI.IUser;
        if (!user) {
            newUser = await PushAPI.user.create({
                account: `eip155:${wallet}`,
                env: ENV.PROD,
            });
        }
        const newPgpDecryptedPvtKey = await PushAPI.chat.decryptPGPKey({
            encryptedPGPPrivateKey: user ? user.encryptedPrivateKey : newUser?.encryptedPrivateKey, 
            signer: _signer
        });
        dispatch(changeChatKey({ chatKey: newPgpDecryptedPvtKey }));
        setPgpDecryptedKey(newPgpDecryptedPvtKey);
    }

    useEffect(() => {
        if (pgpDecryptedPvtKey) {
            setPgpDecryptedKey(pgpDecryptedPvtKey);
        }
        else if (account && !pgpDecryptedKey) {
            initializePush(account);
        };
    }, [account, pgpDecryptedPvtKey]);


    return (
        <Popup className={css.assignees}>
            <div className={css.assignees_head}>
                <h2 className={css.assignees_title}>Chats</h2>
                <CloseButton className={css.assignees_closeBtn} onClick={() => onClose?.()} />
            </div>
            <Chat
                data={member}
                pgpDecryptedPvtKey={pgpDecryptedKey}
                account={account}
            />
        </Popup>
    );
};
