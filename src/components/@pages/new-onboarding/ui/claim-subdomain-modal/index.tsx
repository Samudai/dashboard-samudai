import React, { useEffect, useState } from 'react';
import { Gnosis, GnosisTypes } from '@samudai_xyz/web3-sdk';
import { ClaimSubdomain } from '@samudai_xyz/web3-sdk';
import clsx from 'clsx';
import { ethers } from 'ethers';
import {
    changeDaoSubdomainClaimed,
    changeMemberSubdomainClaimed,
    selectAccount,
    selectActiveDao,
    selectProvider,
} from 'store/features/common/slice';
import {
    useClaimSubdomainDaoMutation,
    useLazyCheckSubdomainExistsQuery,
    useLazyFetchSubdomainInfoQuery,
    useCreateSubdomainDaoMutation,
} from 'store/services/Dao/dao';
import { useGetProviderQuery } from 'store/services/payments/payments';
import {
    useCreateSubdomainMutation,
    useLazyCheckSubdomainAccessForMemberQuery,
    useLazyGetCIDQuery,
    useUpdateClaimSubdomainRequestMutation,
    useUpdateSubDomainMutation,
} from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { GnosisChainValues, IChainList } from 'components/@pages/payments/utils/providerConstants';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Input from 'ui/@form/Input/Input';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import css from './claim-subdomain-modal.module.scss';
import { useNavigate } from 'react-router-dom';
import sendNotification from 'utils/notification/sendNotification';
import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';
interface ClaimSubdomainModalProps {
    type?: 'dao' | 'contributor';
    onClose?: () => void;
}

export const ClaimSubdomainModal: React.FC<ClaimSubdomainModalProps> = ({ type, onClose }) => {
    const daoid = useTypedSelector(selectActiveDao);
    const walletAddress = useTypedSelector(selectAccount);
    const { data: ProviderData } = useGetProviderQuery(daoid!);
    const [subdomain, setSubdomain] = useState('');
    const [subdomainAvailable, setSubdomainAvailable] = useState(false);
    const [popop, setPopop] = useState(1);
    const [safes, setSafes] = useState<{ label: string; value: string }[]>([]);
    const providerEth = useTypedSelector(selectProvider);
    const provider = useTypedSelector(selectProvider);
    const [updateSubDomain] = useUpdateSubDomainMutation();
    const [claimSubdomainMember] = useUpdateClaimSubdomainRequestMutation();
    const [createSubdomain] = useCreateSubdomainMutation();
    const [createSubdomainDao] = useCreateSubdomainDaoMutation();
    const [claimSubdomainDao] = useClaimSubdomainDaoMutation();
    const [checkSubdomainExists] = useLazyCheckSubdomainExistsQuery();
    const [fetchSubdomain] = useLazyFetchSubdomainInfoQuery();
    const [checkSubdomainAccessForMember] = useLazyCheckSubdomainAccessForMemberQuery();
    const [getCID] = useLazyGetCIDQuery();
    const [addressValue, setAddressValue] = useState<string>('');
    const [daoClaimed, setDaoClaimed] = useState(true);
    const [memberClaimed, setMemberClaimed] = useState(true);
    const [chain, setChain] = useState<IChainList>(GnosisChainValues[0]);
    const [chainId, setChainId] = useState<number | null>(null);
    const memberId = getMemberId();
    const dispatch = useTypedDispatch();
    const claimSubdomainInstance = new ClaimSubdomain();
    const [errorMessage, setErrorMessage] = useState('');
    const [errorColor, setErrorColor] = useState('');
    const [isButtonDisabled, setIsButtonDisabled] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // getSafes();
        setSafes([]);
        const funGnosis = async () => {
            const chainId: number = await providerEth!
                .getNetwork()
                .then((network) => network.chainId);
            setChainId(chainId);
            const sdk = new Gnosis(providerEth!, chainId);
            const signer = providerEth?.getSigner();
            const address = await signer?.getAddress();
            const res = (await sdk?.connectGnosis(address!)) as GnosisTypes.UserSafe[];
            setSafes(
                res.map((safe) => ({
                    label: safe.safeAddress,
                    value: safe.safeAddress,
                }))
            );
            console.log(res);
        };
        funGnosis();
    }, [providerEth]);

    useEffect(() => {
        const specialChar = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
        const validSubdomain = specialChar.test(subdomain);
        if (subdomain === '') {
            setErrorMessage('');
            setErrorColor('');
            setIsButtonDisabled(true);
        } else if (!validSubdomain && !subdomain.includes(' ')) {
            const delayDebounceFn = setTimeout(() => {
                claimSubdomainInstance.isSubdomainAvailable(subdomain).then((res) => {
                    setSubdomainAvailable(res);
                    if (res) {
                        setIsButtonDisabled(false);
                        setErrorMessage('This looks good :)');
                        setErrorColor('green');
                    } else {
                        setIsButtonDisabled(true);
                        setErrorMessage('This subdomain is already taken');
                        setErrorColor('red');
                    }
                });
            }, 500);
            return () => clearTimeout(delayDebounceFn);
        } else {
            setIsButtonDisabled(true);
            setErrorMessage('Invalid format for name!');
            setErrorColor('red');
        }
    }, [subdomain]);

    const handleMemberClaim = async () => {
        if (!subdomain) {
            toast('Attention', 5000, 'Enter subdomain name', '')();
            return;
        }
        if (memberClaimed) {
            toast('Attention', 5000, 'You have already claimed a subdomain', '')();
            return;
        }
        try {
            dispatch(changeMemberSubdomainClaimed({ memberSubdomainClaimed: false }));
            setIsButtonDisabled(true);
            setPopop(2);
            const res = await getCID({ memberId, subdomain });
            claimSubdomainInstance.setCID(res.data?.data?.cid as string);
            const subdomainClaimTX = await claimSubdomainInstance.claimSubdomain(
                subdomain,
                walletAddress!
            );

            console.log('subdomainClaimTX', subdomainClaimTX.transactionHash);

            if (subdomainClaimTX.success) {
                const payload = {
                    subdomain: {
                        member_id: memberId,
                        subdomain: subdomain,
                        redirection_link: window.location.origin + '/' + memberId + '/profile',
                        wallet_address: walletAddress!,
                        transaction_hash: subdomainClaimTX.transactionHash,
                    },
                };
                createSubdomain(payload)
                    .unwrap()
                    .then(() => {
                        // toast('Success', 2000, 'Subdomain Created Successfully', '')();
                        setIsButtonDisabled(false);
                        sendNotification({
                            to: [memberId],
                            for: NotificationsEnums.NotificationFor.MEMBER,
                            from: getMemberId(),
                            origin: '/subdomain',
                            by: NotificationsEnums.NotificationCreatedby.MEMBER,
                            metadata: {
                                id: '',
                                redirect_link: `/${getMemberId()}/profile`,
                            },
                            type: NotificationsEnums.SocketEventsToServiceContributorProfile
                                .CONTRIBUTOR_SUBDOMAIN_CLAIMED_SUCCESS,
                        });
                    });
            } else {
                toast('Failure', 5000, 'Something went wrong', 'Try again later!')();
            }
            dispatch(changeMemberSubdomainClaimed({ memberSubdomainClaimed: true }));
        } catch (err: any) {
            //Address already claimed subdomain
            toast('Failure', 5000, 'Something went wrong', err?.reason || err?.message)();
        }
    };
    const handleDaoClaim = async () => {
        if (!subdomain) {
            toast('Attention', 5000, 'Enter subdomain name', '')();
            return;
        }
        if (daoClaimed) {
            toast('Attention', 5000, 'You have already claimed a subdomain', '')();
            return;
        }
        try {
            dispatch(changeDaoSubdomainClaimed({ daoSubdomainClaimed: false }));
            setIsButtonDisabled(true);
            setPopop(2);
            const res = await getCID({ memberId: daoid, subdomain });
            claimSubdomainInstance.setCID(res.data?.data?.cid as string);
            const subdomainClaimTX = await claimSubdomainInstance.claimSubdomain(
                subdomain,
                walletAddress!
            );

            console.log('subdomainClaimTX', subdomainClaimTX.transactionHash);

            if (subdomainClaimTX.success) {
                const payload = {
                    subdomain: {
                        dao_id: daoid,
                        subdomain: subdomain,
                        redirection_link: window.location.origin + '/discovery/dao/' + daoid,
                        wallet_address: walletAddress!,
                        transaction_hash: subdomainClaimTX.transactionHash,
                    },
                };
                createSubdomainDao(payload)
                    .unwrap()
                    .then(() => {
                        // toast('Success', 2000, 'Subdomain Created Successfully', '')();
                        setIsButtonDisabled(false);
                        sendNotification({
                            to: [daoid],
                            for: NotificationsEnums.NotificationFor.ADMIN,
                            from: getMemberId(),
                            origin: '/subdomain',
                            by: NotificationsEnums.NotificationCreatedby.DAO,
                            metadata: {
                                id: '',
                                redirect_link: `/${getMemberId()}/profile`,
                            },
                            type: NotificationsEnums.SocketEventsToServiceDaoProfile
                                .DAO_SUBDOMAIN_CLAIMED_SUCCESS,
                        });
                    });
            } else {
                toast('Failure', 5000, 'Something went wrong', 'Try again later!')();
            }
            dispatch(changeDaoSubdomainClaimed({ daoSubdomainClaimed: true }));
        } catch (err: any) {
            //Address already claimed subdomain
            toast('Failure', 5000, 'Something went wrong', err?.reason || err?.message)();
        }
    };

    // const handleMemberClaim = async () => {
    //     if (!subdomain) {
    //         toast('Attention', 5000, 'Enter subdomain name', '')();
    //         return;
    //     }
    //     if (memberClaimed) {
    //         toast('Attention', 5000, 'You have already requested a subdomain', '')();
    //         return;
    //     }
    //     try {
    //         // const sdk = new Subdomain(process.env.REACT_APP_ENV!);
    //         // const res = await sdk.claimSubdomain(subdomain, provider!);
    //         const res = await claimSubdomainMember({
    //             memberId: getMemberId(),
    //             subdomain: subdomain,
    //             walletAddress: walletAddress!,
    //         }).unwrap();

    //         if (res.data?.message) {
    //             // await updateSubDomain({
    //             //     memberId: getMemberId(),
    //             //     subdomain: `${subdomain}.samudai.eth`,
    //             // }).unwrap();
    //             mixpanel.track('contributor_subdomain_claimed', {
    //                 member_id: getMemberId(),
    //                 timestamp: new Date().toUTCString(),
    //                 subdomain: `${subdomain}.samudai.eth`,
    //             });
    //             toast(
    //                 'Success',
    //                 50000,
    //                 'Successfully Requested',
    //                 'You will recieve an airdrop soon if approved'
    //             )();
    //             dispatch(changeMemberSubdomainClaimed({ memberSubdomainClaimed: true }));
    //             onClose?.();
    //         } else {
    //             toast('Failure', 5000, 'Something went wrong', 'False')();
    //         }
    //     } catch (err: any) {
    //         //Address already claimed subdomain
    //         toast('Failure', 5000, 'Something went wrong', err?.reason || err?.message)();
    //     }
    // };

    // const handleDaoClaim = async () => {
    //     if (!subdomain) {
    //         toast('Attention', 5000, 'Enter subdomain name', '')();
    //         return;
    //     }
    //     if (!addressValue) {
    //         toast('Attention', 5000, 'Enter a SAFE Address', '')();
    //         return;
    //     }
    //     if (!ethers.utils.isAddress(addressValue)) {
    //         toast('Attention', 5000, 'Enter a valid SAFE Address', '')();
    //         return;
    //     }
    //     if (daoClaimed) {
    //         toast('Attention', 5000, 'You have already requested a subdomain', '')();
    //         return;
    //     }
    //     try {
    //         setPopop(2);
    //         const res = await checkSubdomainExists(subdomain).unwrap();
    //         if (res?.data?.exists === false) {
    //             const r = await claimSubdomainDao({
    //                 daoId: daoid!,
    //                 subdomain: `${subdomain}`,
    //                 providerAddress: addressValue,
    //             }).unwrap();
    //             if (r.data?.message === 'success') {
    //                 toast(
    //                     'Success',
    //                     50000,
    //                     'Subdomain successfully requested',
    //                     'You will recieve an airdrop soon if approved'
    //                 )();
    //                 dispatch(changeDaoSubdomainClaimed({ daoSubdomainClaimed: true }));
    //                 mixpanel.track('admin_subdomain_claim', {
    //                     dao_id: daoid!,
    //                     member_id: getMemberId(),
    //                     timestamp: new Date().toUTCString(),
    //                     subdomain: `${subdomain}.samudai.eth`,
    //                 });
    //                 onClose?.();
    //             } else {
    //                 toast('Failure', 5000, 'Something went wrong', 'False')();
    //             }
    //         } else {
    //             toast(
    //                 'Failure',
    //                 7000,
    //                 'Something went wrong',
    //                 'This subdomain has already been claimed. If you want to raise a query, please raise a ticket on our discord channel.'
    //             )();
    //         }
    //     } catch (err: any) {
    //         //Address already claimed subdomain
    //         toast('Failure', 5000, 'Something went wrong', err?.reason || err?.message)();
    //     }
    // };

    useEffect(() => {
        if (type === 'dao') {
            const fn = async () => {
                const res = await fetchSubdomain(daoid!).unwrap();
                if (res.data?.data) {
                    setDaoClaimed(true);
                } else if (res.data) {
                    setDaoClaimed(false);
                }
            };
            fn();
        }

        if (type === 'contributor') {
            const fn = async () => {
                const res = await checkSubdomainAccessForMember(memberId!).unwrap();
                if (res.data?.access) {
                    setMemberClaimed(false);
                } else if (res.data) {
                    setMemberClaimed(true);
                }
            };
            fn();
        }
    }, [daoid, memberId]);

    return (
        <Popup className={css.root} onClose={onClose}>
            {popop === 1 ? (
                <div data-analytics-parent="subdomain_claim_modal">
                    <h2 className={css.title}>
                        <span>🎉</span>
                        <span>Claim Subdomain</span>
                    </h2>

                    <p className={css.text}>
                        {type === 'dao'
                            ? 'Your DAO now has an identity, send it to anyone over the internet.'
                            : 'You now have a unique identity, send it to anyone over the internet.'}
                    </p>

                    <PopupSubtitle className={css.subtitle} text="Claim Subdomain" />

                    <div className={css.input_container}>
                        <Input
                            className={css.input}
                            value={subdomain}
                            onChange={(ev) => {
                                const subdomain = ev.target.value.toLowerCase();
                                setSubdomain(subdomain);
                            }}
                            placeholder={type === 'dao' ? 'Your DAO Name' : 'Your Name'}
                            redOrGreen={errorColor}
                            error={errorMessage}
                        />
                        <div className={clsx(css.text, css.input_text)}>.samudai.eth</div>
                    </div>

                    {/* {type === 'dao' && (
                        <div className={css.input_container}>
                            <Input
                                className={clsx(css.input, css.input_wallet)}
                                value={addressValue}
                                onChange={(ev) => setAddressValue(ev.target.value)}
                                placeholder={'Wallet Address'}
                            />
                            <Select
                        className={clsx(css.select)}
                        classNamePrefix="rs"
                        // defaultValue={
                        //   safes.map((safe) => ({
                        //     label: safe,
                        //     value: safe,
                        //   }))[0]
                        // }
                        formatOptionLabel={(data: { value: string }) => (
                            <div style={{ color: 'white' }}>{data.value}</div>
                        )}
                        placeholder="Choose Wallet"
                        isMulti={false}
                        isSearchable={false}
                        styles={paymentsSelectStyles}
                        options={safes.filter((safe) => safe.value !== addressValue?.value)}
                        value={addressValue}
                        isClearable={false}
                        onChange={(value) => {
                            console.log(value);
                            setAddressValue(value as { label: string; value: string });
                        }}
                        data-analytics-click="safe_select"
                    />
                        </div>
                    )} */}

                    <button
                        data-analytics-click="subdomaim_claim"
                        className={css.button}
                        onClick={() => {
                            type === 'dao' ? handleDaoClaim() : handleMemberClaim();
                        }}
                        style={{ background: isButtonDisabled ? '#52585E' : '' }}
                        disabled={isButtonDisabled}
                    >
                        Request Subdomain
                    </button>
                </div>
            ) : (
                <div>
                    <h2 className={css.title}>
                        <span>🎉</span>
                        <span>Subdomain Claimed!</span>
                    </h2>

                    <p className={css.text}>
                        {type === 'dao'
                            ? 'Your DAO now has an identity, send it to anyone over the internet.'
                            : 'You now have a unique identity, send it to anyone over the internet.'}
                    </p>

                    <p className={css.text}>We will notify it to you once done ✨</p>

                    <img className={css.frame} src="/img/telegram-frame.png" alt="" />

                    <p className={css.text} style={{ maxWidth: '370px' }}>
                        Also connect your Telegram for Instant Notifications.
                    </p>

                    <button
                        className={css.button}
                        onClick={() => {
                            navigate(`/${memberId}/settings/contributor/apps`);
                            onClose?.();
                        }}
                    >
                        Connect Telegram
                    </button>
                </div>
            )}
        </Popup>
    );
};
