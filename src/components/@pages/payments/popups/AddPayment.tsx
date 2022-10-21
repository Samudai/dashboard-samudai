import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Select from 'react-select';
import AsyncSelect from 'react-select/async';
import sendNotification from '../../../../utils/notification/sendNotification';
import { IProviderList, providerValues } from '../utils/constants';
import {
  GnosisChainValues,
  IChainList,
  ParcelChainValues,
} from '../utils/providerConstants';
import { paymentsSelectStyles } from '../utils/selectStyles';
import { currencyAdd } from '../utils/util';
import {
  Auth,
  IMember,
  Member,
  NotificationsEnums,
} from '@samudai_xyz/gateway-consumer-types';
import { NotificationPartialData } from '@samudai_xyz/gateway-consumer-types';
import { Gnosis, GnosisTypes, UserTokenBalance } from '@samudai_xyz/web3-sdk';
import { UserTokenBalanceResponse } from '@samudai_xyz/web3-sdk/dist/types/tokenBalance/utils/types';
import axios from 'axios';
import clsx from 'clsx';
import { ethers } from 'ethers';
import { connect } from 'http2';
import {
  selectAccount,
  selectActiveDao,
  selectProvider,
} from 'store/features/common/slice';
import { selectSocket } from 'store/features/common/slice';
import { addPaymentsRequest } from 'store/services/payments/model';
import {
  useGetParcelBalanceMutation,
  useGetProviderQuery,
} from 'store/services/payments/payments';
import { useLazySearchMemberQuery } from 'store/services/userProfile/userProfile';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Complete from 'ui/Complete/Complete';
import { debounceFunction } from 'utils/helperFunctions';
import { parcelSign } from 'utils/parcelUtils';
import { toast } from 'utils/toast';
import { IPaymentCurrency } from 'utils/types/Payments';
import { getMemberId } from 'utils/utils';
import PaymentsCustomControl from '../PaymentsCustomControl';
import styles from '../styles/AddPayment.module.scss';

require('dotenv').config();

interface AddPaymentProps {
  onClose?: () => void;
  onSubmit: (data: addPaymentsRequest) => void;
}

const AddPayment: React.FC<AddPaymentProps> = ({ onClose, onSubmit }) => {
  const { daoid } = useParams();
  const providerEth = useTypedSelector(selectProvider);
  const connectedWallet = useTypedSelector(selectAccount);
  const activeDao = useTypedSelector(selectActiveDao);
  const member_id = getMemberId();
  const account = useTypedSelector(selectAccount);
  const [getParcelBalance] = useGetParcelBalanceMutation();
  const { data: ProviderData } = useGetProviderQuery(daoid!);
  const notificationsSocket = useTypedSelector(selectSocket);
  const [safeOwners, setSafeOwners] = useState<string[]>([]);

  let safeParcel: IProviderList[] = [
    {
      id: 0,
      name: 'Select Safe Address',
      chain_id: 0,
    },
  ];
  let safeGnosis: IProviderList[] = [
    {
      id: 0,
      name: 'Select Safe Address',
      chain_id: 0,
    },
  ];
  let safeWallet: IProviderList[] = [
    {
      id: 0,
      name: 'Select Wallet Address',
      chain_id: 0,
    },
  ];

  ProviderData?.data?.data.forEach((item) => {
    if (item.provider_type === 'gnosis') {
      safeGnosis.push({
        id: Number(item.id),
        name: item.address,
        chain_id: item?.chain_id,
      });
    }
  });
  ProviderData?.data?.data.forEach((item) => {
    if (item.provider_type === 'parcel') {
      safeParcel.push({
        id: Number(item.id),
        name: item.address,
        chain_id: item?.chain_id,
      });
    }
  });
  ProviderData?.data?.data.forEach((item) => {
    if (item.provider_type === 'wallet') {
      safeWallet.push({
        id: Number(item.id),
        name: item.address,
        chain_id: item?.chain_id,
      });
    }
  });

  const [provider, setProvider] = useState<IProviderList>(providerValues[0]);
  const [safeParcelData, setSafeParcelData] = useState<IProviderList>(safeParcel[0]);
  const [safeGnosisData, setSafeGnosisData] = useState<IProviderList>(safeGnosis[0]);
  const [safeWalletData, setSafeWalletData] = useState<IProviderList>(safeWallet[0]);
  const [currency, setCurrency] = useState<IPaymentCurrency>({} as IPaymentCurrency);
  const [currencyList, setCurrencyList] = useState<IPaymentCurrency[]>(
    [] as IPaymentCurrency[]
  );
  const [chain, setChain] = useState<IChainList>(GnosisChainValues[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [receiver, setReceiver] = useState('');
  const [address, setAddress] = useInput('');
  const [bounty, setBounty] = useInput('');
  const [sdkVale, setSdkValue] = useState<Gnosis | null>(null);
  const [searchMember] = useLazySearchMemberQuery();
  const [receiversData, setReceiversData] = useState<Member[]>([]);
  const [selectedReceiver, setSelectedReceiver] = useState<Member>({} as Member);
  const [chainId, setChainId] = useState<number>(0);

  // const [balance, setBalance] = useState<>('');

  const getCurrency = async () => {
    setCurrency({} as IPaymentCurrency);
    setCurrencyList([] as IPaymentCurrency[]);
    let value;
    let currencyVal: IPaymentCurrency[] = [];
    if (provider.name === 'gnosis') {
      if (!!providerEth && !!safeGnosisData.chain_id) {
        value = new Gnosis(providerEth, safeGnosisData.chain_id);
        const res = (await value.getSafeBalance(
          safeGnosisData.name
        )) as GnosisTypes.SafeBalanceUsdResponse[];
        if (res.length > 0) {
          res.forEach((item: GnosisTypes.SafeBalanceUsdResponse, id: number) => {
            currencyVal.push({
              currency: !!item.token
                ? item.token.name
                : safeGnosisData.chain_id === 1 || safeGnosisData.chain_id === 5
                ? 'ETH'
                : 'MATIC',
              balance: ethers.utils.formatEther(item.balance),
              token_address: item.tokenAddress,
              value: !!item.token
                ? item.token.name
                : safeGnosisData.chain_id === 1 || safeGnosisData.chain_id === 5
                ? 'ETH'
                : 'MATIC',
            });
          });

          setCurrency(currencyVal[0]);
          setCurrencyList(currencyVal);
        }
      }
    } else if (provider.name === 'parcel') {
      if (!!safeParcelData.chain_id) {
        setCurrency({} as IPaymentCurrency);
        setCurrencyList([] as IPaymentCurrency[]);
        const auth: Auth = await parcelSign(providerEth!);
        const payload = {
          auth,
          chainId: safeParcelData.chain_id,
          safeAddress: safeParcelData.name,
        };
        getParcelBalance(payload)
          .unwrap()
          .then((res) => {
            if (
              (res?.data?.balances as GnosisTypes.SafeBalanceUsdResponse[]).length > 0
            ) {
              res.data?.balances.forEach((item: GnosisTypes.SafeBalanceUsdResponse) => {
                currencyVal.push({
                  currency: !!item.token
                    ? item.token.name
                    : safeGnosisData.chain_id === 1 || safeGnosisData.chain_id === 5
                    ? 'ETH'
                    : 'MATIC',
                  balance: ethers.utils.formatEther(item.balance),
                  token_address: item.tokenAddress,
                  value: !!item.token
                    ? item.token.name
                    : safeGnosisData.chain_id === 1 || safeGnosisData.chain_id === 5
                    ? 'ETH'
                    : 'MATIC',
                });
              });
              setCurrency(currencyVal[0]);
              setCurrencyList(currencyVal);
            }
          });
      }
    } else if (provider.name === 'wallet') {
      setCurrency({} as IPaymentCurrency);
      setCurrencyList([] as IPaymentCurrency[]);
      const tokenBalance = new UserTokenBalance();
      let chainId: number = await providerEth!
        .getNetwork()
        .then((network) => network.chainId);
      setChainId(chainId);
      const signer = providerEth?.getSigner();
      const bal = await signer?.getBalance();
      const res = await tokenBalance.getBalance(chainId!, connectedWallet!);
      console.log(chainId!, connectedWallet!);
      (res as UserTokenBalanceResponse[]).forEach((item) => {
        currencyVal.push({
          currency: item.symbol || 'ETH',
          balance: item.balance || '0',
          token_address: item.contractAddress || '',
          value: item.symbol || 'ETH',
        });
      });

      currencyVal.push(currencyAdd(chainId, ethers.utils.formatEther(bal!)));
      setCurrency(currencyVal[0]);
      setCurrencyList(currencyVal);
    }

    if (value) setSdkValue(value);
  };

  const getSafeOwners = async () => {
    if (provider.name === 'gnosis') {
      if (!!providerEth && !!safeGnosisData.chain_id) {
        const value = new Gnosis(providerEth, safeGnosisData.chain_id);
        const res = (await value.getSafeOwners(safeGnosisData.name)) as string[];
        if (res.length > 0) {
          setSafeOwners(res);
        }
      }
    }
  };

  useEffect(() => {
    getCurrency();
    getSafeOwners();
  }, [
    getParcelBalance,
    provider?.name,
    providerEth,
    safeGnosisData?.name,
    safeGnosisData?.chain_id,
    safeParcelData?.chain_id,
    safeParcelData?.name,
    safeWalletData?.chain_id,
    safeWalletData?.name,
  ]);

  // useEffect(() => {
  //   console.log('receiver', receiver);
  //   if (receiver.trim().length === 0) return;
  //   const fun = async () => {
  //     try {
  //       const res = await searchMember(receiver).unwrap();
  //       setReceiversData(res.data || []);
  //     } catch (err) {
  //       console.error(err);
  //     }
  //   };
  //   fun();
  // }, [receiver]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let chainId: number = await providerEth!
      .getNetwork()
      .then((network) => network.chainId);
    let transaction_hash: GnosisTypes.SafeTransactionResponse =
      {} as GnosisTypes.SafeTransactionResponse;
    let proposalId = '';
    let hash = '';
    if (!receiver && !address && !bounty) {
      toast('Failure', 5000, 'Input Field cannot be empty', '')();
      return;
    }

    if (address.length !== 42) {
      toast('Failure', 5000, 'Invalid Address', '')();
      return;
    }

    if (Number(bounty) > Number(currency.value)) {
      return toast('Failure', 5000, 'Insufficient Balance', '')();
    }
    if (provider.name === 'gnosis') {
      if (!!providerEth) {
        const connectedWallet = await providerEth.getSigner().getAddress();
        if (!safeOwners.includes(connectedWallet)) {
          toast(
            'Failure',
            5000,
            'Unable to create transaction',
            'You are not an owner of this safe'
          )();
          return;
        }
      }
    }

    if (!!receiver && !!address && !!bounty) {
      if (provider.name === 'gnosis') {
        if (chainId === safeGnosisData.chain_id) {
          transaction_hash = (await (sdkVale as Gnosis).createSingleGnosisTx(
            address,
            ethers.utils.parseEther(bounty).toString(),
            safeGnosisData.name,
            account!
          )) as GnosisTypes.SafeTransactionResponse;
        } else {
          await window.ethereum!.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: '0x05' }],
          });
          transaction_hash = (await (sdkVale as Gnosis).createSingleGnosisTx(
            address,
            ethers.utils.parseEther(bounty).toString(),
            safeGnosisData.name,
            account!
          )) as GnosisTypes.SafeTransactionResponse;
        }
      } else if (provider.name === 'parcel') {
        if (chainId !== safeParcelData.chain_id) {
          // await window.ethereum!.request({
          //   method: 'wallet_switchEthereumChain',
          //   params: [{ chainId: ethers.utils.hexlify(safeGnosisData.chain_id!) }],
          // });

          const auth: Auth = await parcelSign(providerEth!);
          const headers = {
            authorization: 'Bearer ' + localStorage.getItem('jwt'),
            daoId: daoid!,
          };

          const res = await axios.post(
            `${process.env.REACT_APP_GATEWAY}api/parcel/create`,
            {
              auth,
              chainId: safeParcelData.chain_id,
              safeAddress: safeParcelData.name,
              txData: {
                proposalName: 'samudaiTransaction',
                description: 'Transaction from samudai',
                disbursement: [
                  {
                    token_address: currency.token_address,
                    amount: bounty,
                    address: address,
                    tag_name: 'payout',
                    category: 'Bounty',
                    comment: 'Bounty from Samudai',
                    amount_type: 'TOKEN',
                    referenceLink: '',
                  },
                ],
              },
            },
            { headers }
          );
          proposalId = res.data.data.result.proposalId;
        } else {
          const auth: Auth = await parcelSign(providerEth!);
          const headers = {
            authorization: 'Bearer ' + localStorage.getItem('jwt'),
            daoId: daoid!,
          };

          const res = await axios.post(
            `${process.env.REACT_APP_GATEWAY}api/parcel/create`,
            {
              auth,
              chainId: safeParcelData.chain_id,
              safeAddress: safeParcelData.name,
              txData: {
                proposalName: 'samudaiTransaction',
                description: 'Transaction from samudai',
                disbursement: [
                  {
                    token_address: currency.token_address,
                    amount: bounty,
                    address: address,
                    tag_name: 'payout',
                    category: 'Bounty',
                    comment: 'Bounty from Samudai',
                    amount_type: 'TOKEN',
                    referenceLink: '',
                  },
                ],
              },
            },
            { headers }
          );
          proposalId = res.data.data.result.proposalId;
        }
      } else {
        if (chainId === safeWalletData.chain_id) {
          let tx = {
            to: address,
            value: ethers.utils.parseEther(bounty),
          };
          const signer = providerEth?.getSigner();
          const res = await signer?.sendTransaction(tx);
          hash = res?.hash!;
        } else {
          await window.ethereum!.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: ethers.utils.hexlify(safeWalletData.chain_id!) }],
          });
          let tx = {
            to: address,
            value: ethers.utils.parseEther(bounty),
          };
          const signer = providerEth?.getSigner();
          const res = await signer?.sendTransaction(tx);
          hash = res?.hash!;
        }
      }
    }
    const date = new Date().toISOString();

    onSubmit({
      payment: {
        sender:
          provider.name === 'gnosis'
            ? safeGnosisData.name
            : provider.name === 'parcel'
            ? safeParcelData.name
            : connectedWallet!,
        receiver: address, //TODO fetch UUID of receive from backend
        value: {
          currency: currency.currency,
          amount: bounty,
          contract_address: currency.token_address || '',
        },
        dao_id: daoid!,
        transaction_hash:
          provider.name === 'gnosis'
            ? transaction_hash.safeTxHash
            : provider.name === 'parcel'
            ? proposalId
            : hash,
        payment_type: provider.name,
        initiated_at: date,
        created_by: member_id,
        status: provider.name === 'wallet' ? 'paid' : 'pending',
        chain_id:
          provider.name === 'gnosis'
            ? safeGnosisData.chain_id!
            : provider.name === 'parcel'
            ? safeParcelData.chain_id!
            : chainId!,
      },
    });
    setComplete(true);
  };

  const allowButton = [receiver, address, bounty].every((val) => val.trim() !== '');

  return (
    <React.Fragment>
      {!complete ? (
        <Popup className={styles.root}>
          <PopupTitle
            icon="/img/icons/file.png"
            title={
              <>
                <strong>New</strong> Payment
              </>
            }
          />
          <form className={styles.form} onSubmit={handleSubmit}>
            <PopupSubtitle
              text="Select a Payment Method"
              className={styles.providerTitle}
            />
            <Select
              value={provider}
              className={styles.select}
              options={providerValues
                .map((item) => ({ ...item, value: item.id }))
                .filter((i) => i.id !== provider.id && i.id !== 0)}
              onChange={(value) => setProvider(value as IProviderList)}
              formatOptionLabel={PaymentsCustomControl}
              isSearchable={false}
              classNamePrefix="rs"
              styles={paymentsSelectStyles}
            />
            <PopupSubtitle
              text="Select a Safe Address"
              className={styles.providerTitle}
            />
            {provider.name === 'gnosis' && (
              <Select
                value={safeGnosisData}
                className={styles.select}
                options={safeGnosis
                  .map((item) => ({ ...item, value: item.id }))
                  .filter((i) => i.id !== safeGnosisData.id && i.id !== 0)}
                onChange={(value) => setSafeGnosisData(value as IProviderList)}
                formatOptionLabel={PaymentsCustomControl}
                isSearchable={false}
                classNamePrefix="rs"
                styles={paymentsSelectStyles}
              />
            )}
            {provider.name === 'parcel' && (
              <Select
                value={safeParcelData}
                className={styles.select}
                options={safeParcel
                  .map((item) => ({ ...item, value: item.id }))
                  .filter((i) => i.id !== safeParcelData.id && i.id !== 0)}
                onChange={(value) => setSafeParcelData(value as IProviderList)}
                formatOptionLabel={PaymentsCustomControl}
                isSearchable={false}
                classNamePrefix="rs"
                styles={paymentsSelectStyles}
              />
            )}
            {provider.name === 'wallet' && (
              <>
                <Input
                  value={connectedWallet!}
                  className={styles.input}
                  placeholder="Wallet Address"
                />
                <PopupSubtitle text="Chain" className="add-payments__chain-subtitle" />
                <Select
                  formatOptionLabel={PaymentsCustomControl}
                  isSearchable={false}
                  styles={paymentsSelectStyles}
                  options={GnosisChainValues.filter((i) => i.chain_id === chainId)}
                  value={GnosisChainValues.find((i) => i.chain_id === chainId)}
                  onChange={(value) => setChain(value as IChainList)}
                />
              </>
            )}
            <Input
              value={receiver}
              className={styles.input}
              placeholder="Receiver Name"
              onChange={(e) => setReceiver(e.target.value)}
            />
            <Input
              value={address}
              className={styles.input}
              placeholder="Address of the recipient"
              onChange={setAddress}
            />
            {/* <PopupSubtitle text="Select Receiver" className={styles.mSuptitle} />
            <Select
              value={selectedReceiver}
              options={receiversData
                .map((item) => ({ ...item, value: item.member_id }))
                .filter((i) => i.member_id !== currency.currency)}
              onChange={(value) =>{
                setReceiver(value.)
                setSelectedReceiver(value as Member)}}
              isSearchable={false}
              className={styles.currency}
              classNamePrefix="rs"
              formatOptionLabel={({ username }: Member) => (
                <div className={styles.currencyName}>{username}</div>
              )}
              styles={paymentsSelectStyles}
            /> */}
            <div className={styles.row}>
              <div className={styles.col}>
                <PopupSubtitle text="Bounty/Payout" className={styles.mSuptitle} />
                <Input
                  value={bounty}
                  className={styles.mInput}
                  placeholder={
                    !currency.balance ? '$amount' : currency.balance.slice(0, 4)
                  }
                  onChange={setBounty}
                />
              </div>
              <div className={styles.col}>
                <PopupSubtitle text="Currency" className={styles.mSuptitle} />
                <Select
                  value={currency}
                  options={currencyList
                    .map((item) => ({ ...item, value: item.currency }))
                    .filter((i) => i.currency !== currency.currency)}
                  onChange={(value) => setCurrency(value as IPaymentCurrency)}
                  isSearchable={false}
                  className={styles.currency}
                  classNamePrefix="rs"
                  formatOptionLabel={({ currency }: IPaymentCurrency) => (
                    <div className={styles.currencyName}>{currency}</div>
                  )}
                  styles={paymentsSelectStyles}
                />
              </div>
            </div>
            {allowButton && (
              <Button type="submit" color="orange" className={styles.submitBtn}>
                <span>Pay</span>
              </Button>
            )}
          </form>
        </Popup>
      ) : (
        <Popup className={styles.root}>
          <PopupTitle icon="/img/icons/complete.png" title="Done" />
          <div className={styles.center}>
            <Complete />
            <p className={styles.sent}>
              The payment has been <span>sent</span>
            </p>
          </div>
          <Button
            color="green"
            onClick={onClose}
            className={clsx(styles.submitBtn, styles.submitBtnComplete)}
          >
            <span>Complete</span>
          </Button>
        </Popup>
      )}
    </React.Fragment>
  );
};

export default AddPayment;
