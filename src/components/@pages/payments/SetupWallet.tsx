import React from 'react';
import css from './styles/SetupWallet.module.scss';
import Sprite from 'components/sprite';
import AddProvider from './popups/AddProvider';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { getMemberId } from 'utils/utils';
import { selectActiveDao } from 'store/features/common/slice';
import { providerList } from 'store/features/payments/paymentsSlice';
import { useAddProviderMutation } from 'store/services/payments/payments';
import sendNotification from 'utils/notification/sendNotification';
import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';
import { useTypedSelector } from 'hooks/useStore';

const SetupWallet: React.FC = () => {
    const addProvider = usePopup();
    const activeDao = useTypedSelector(selectActiveDao);
    const providers = useTypedSelector(providerList);

    const [addProviderApi] = useAddProviderMutation();

    const handleAddProvider = (provider: {
        provider_type: string;
        chain_id: number;
        address: string;
        name: string;
    }) => {
        const payload = {
            ...provider,
            dao_id: activeDao!,
            created_by: getMemberId(),
            is_default: providers.length === 0,
        };
        addProviderApi({ provider: payload })
            .unwrap()
            .then((res) => {
                if (res?.data?.provider_id) {
                    sendNotification({
                        to: [activeDao!],
                        for: NotificationsEnums.NotificationFor.ADMIN,
                        from: getMemberId(),
                        by: NotificationsEnums.NotificationCreatedby.MEMBER,
                        metadata: {
                            id: res.data.provider_id,
                            redirect_link: `/${activeDao!}/payments`,
                        },
                        type: NotificationsEnums.SocketEventsToServicePayment.PROVIDER_ADDED,
                    });
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };

    return (
        <>
            <button className={css.connectWalletBtn} onClick={addProvider.open}>
                <Sprite url="/img/sprite.svg#wallet" />
                <span>Set Up Wallet</span>
            </button>
            <PopupBox active={addProvider.active} onClose={addProvider.close}>
                <AddProvider onSubmit={handleAddProvider} onClose={addProvider.close} />
            </PopupBox>
        </>
    );
};

export default SetupWallet;
