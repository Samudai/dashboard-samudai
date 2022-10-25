import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { defaultProviderData } from '../../../store/services/Dashboard/model';
import { getMemberIdfromAddress } from '../../../utils/utils';
import { alchemy } from './utils/Alchemy';
import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';
import { Gnosis, GnosisFetch } from '@samudai_xyz/web3-sdk';
import { TokenMetadataResponse } from 'alchemy-sdk';
import dayjs from 'dayjs';
import { ethers } from 'ethers';
import { selectActiveDao, selectProvider } from 'store/features/common/slice';
import { providerList } from 'store/features/payments/paymentsSlice';
import { useLazyGetDefaultProviderQuery } from 'store/services/Dashboard/dashboard';
import { addPaymentsRequest, daoPaymentObject } from 'store/services/payments/model';
import {
  useAddPaymentsMutation,
  useGetPaymentByDaoQuery,
  useLazyGetPaymentByDaoQuery,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import AddPayment from 'components/@pages/payments/popups/AddPayment';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import sendNotification from 'utils/notification/sendNotification';
import { IPayment } from 'utils/types/Payments';
import { getMemberId } from 'utils/utils';
import PaymentsTable from './PaymentsTable';
import './styles/PaymentsHistory.scss';

const Tabs = {
  'Past Transactions': 'paid',
  'Pending Payments': 'pending',
};

const PaymentsHistory: React.FC = () => {
  const { daoid } = useParams();
  const activeDao = useTypedSelector(selectActiveDao);
  const providerEth: any = useTypedSelector(selectProvider);
  const [addPaymentTrigger, { isLoading }] = useAddPaymentsMutation();
  const member_id = getMemberId();
  const {
    data: paymentsData,
    isSuccess,
    refetch,
    isFetching,
  } = useGetPaymentByDaoQuery(daoid!);
  const [paymentsRes, setPaymentsRes] = useState<daoPaymentObject[]>([]);
  const addPayment = usePopup();
  const [paymentTab, setPaymentTab] = useState<string>(Tabs['Past Transactions']);
  const [temp, setTemp] = useState<boolean>(false);
  const providers: any = useTypedSelector(providerList);
  const [getDefaultProvider] = useLazyGetDefaultProviderQuery();

  console.log('payment history', providers);

  const handleAddPayment = (payment: any) => {
    addPaymentTrigger(payment)
      .unwrap()
      .then(async (res) => {
        console.log(res);
        // const receiver = await getMemberIdfromAddress(res.data!.receiver);
        sendNotification({
          to: [res.data!.receiver],
          for: NotificationsEnums.NotificationFor.ADMIN,
          from: member_id,
          origin: '/payments',
          by: NotificationsEnums.NotificationCreatedby.MEMBER,
          metadata: {
            id: res.data!.payment_id!,
            // id: paymentMock.payment_id,
          },
          type: NotificationsEnums.SocketEventsToService.PAYMENT_CREATED_NOTIFICATION,
        });
      });
  };

  const getTransactions = async () => {
    const defaultProviderData: any = await getDefaultProvider(daoid!).unwrap();
    console.log('payment provider', defaultProviderData);

    if (defaultProviderData) {
      const gnosis = new GnosisFetch(
        defaultProviderData.data.address,
        defaultProviderData.data.chain_id
      );
      // const trans: any = await gnosis.getExecutedTransactions();

      /* Getting 20 transactions from the provider. */
      const trans2: any = await gnosis.getRecentTransactions();
      // console.log('payment coins', coins);
      const completed: any = [];
      const pending: any = [];
      const txn: any = [];
      // console.log('payment pend raw', trans2);
      trans2.results.map((item: any) => {
        if (item.isExecuted) {
          completed.push({ ...item, status: 'paid' });
          txn.push({
            ...item,
            status: 'paid',
            chain_id: defaultProviderData.data.chain_id,
            payment_type: defaultProviderData.provider_type,
          });
        } else {
          pending.push({ ...item, status: 'pending' });
          txn.push({
            ...item,
            status: 'pending',
            chain_id: defaultProviderData.data.chain_id,
            payment_type: defaultProviderData.provider_type,
          });
        }
      });
      console.log('payment trans', pending, completed, txn);
      return { completed, pending, txn };
    } else if (providers.length) {
      const gnosis = new GnosisFetch(
        providers[0].data.address,
        providers[0].data.chain_id
      );
      const trans2: any = await gnosis.getRecentTransactions();
      const completed: any = [];
      const pending: any = [];
      const txn: any = [];
      trans2.results.map((item: any) => {
        if (item.blockNumber) {
          item.payment_type = 'gnosis';
          completed.push({ ...item, status: 'paid' });
          txn.push({
            ...item,
            status: 'paid',
            chain_id: providers[0].data.chain_id,
            payment_type: providers[0].provider_type,
          });
        } else {
          pending.push({ ...item, status: 'pending' });
          txn.push({
            ...item,
            status: 'pending',
            chain_id: providers[0].data.chain_id,
            payment_type: providers[0].provider_type,
          });
        }
      });
      // console.log('payment trans', pending, completed);
      return { completed, pending, txn };
    } else {
      console.log(' no providers added'); // TODO: Handle this situation by adding a button.
    }
  };

  useEffect(() => {
    const fn = async () => {
      const transactionData = await getTransactions();
      console.log('payment pending', transactionData);

      const alchemyObj = alchemy(transactionData?.txn?.[0].chain_id);
      // console.log('payment alchemy', alchemyObj);
      const txnInFormat: any = [];
      const coins: any = {};
      // console.log('payment txn', transactionData?pay.txn);
      await transactionData?.txn.forEach(async (txn: any) => {
        // If txn data is null, its a ETH txn.
        let value: any = [];
        if (txn.value > '0') {
          // Ethereum Transaction
          value = {
            //arr
            amount: ethers.utils.formatEther(txn.value) || '0',
            currency: 'ETH',
            contract_address: txn.gasToken,
            name: 'Ethereum',
            logo: '',
          };
        } else if (txn?.dataDecoded === undefined) {
          // console.log('payment incomplete', txn);
        } else if (txn?.dataDecoded?.method === 'transfer') {
          // ERC20 Transaction
          if (coins[txn.to] === undefined) {
            const metadata: TokenMetadataResponse =
              await alchemyObj.core.getTokenMetadata(txn.to);
            coins[txn.to] = metadata;
            value = {
              amount:
                ethers.utils.formatEther(txn.dataDecoded.parameters[1].value) || '0',
              currency: metadata.symbol,
              contract_address: txn.to,
              name: metadata.name,
              logo: metadata.logo,
            };
          } else {
            const metadata = coins[txn.to];
            value = {
              amount:
                ethers.utils.formatEther(txn.dataDecoded.parameters[1].value) || '0',
              currency: metadata.symbol,
              contract_address: txn.to,
              name: metadata.name,
              logo: metadata.logo,
            };
          }
        } else {
          if (txn.transaction_type === 'MULTISIG_TRANSACTION') {
            // Might be Batch Transaction
          } else if (txn.transaction_type === 'ETHEREUM_TRANSACTION') {
            // INCOMING PAYMENT
            // SAFE TO SAFE TRANSACTION
          }
          //txn type === 'MULTISIG_TRANSACTION' && transfers.length > 1 => Multicall(uniswap etc)
          // console.log('payment incomplete', txn);
          // Might be a gnosis operation like add owner, remove owner, etc.
          // Can also be a multicall for swapping tokens
          // TODO: Handle this case. (added the metadata for reference)
          // "safe": "0x074a70A097e7060A1d4E0424651aF7b26c500A6C",
          // "to": "0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45",
          // "value": "0",
          // "data": "0x5ae401dc00000000000000000000000000000000000000000000000000000000634d5a1b000000000000000000000000000000000000000000000000000000000000004000000000000000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000000000000000000040000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000000e45023b4df000000000000000000000000a0b86991c6218b36c1d19d4a2e9eb0ce3606eb48000000000000000000000000c02aaa39b223fe8d0a0e5c4f27ead9083c756cc200000000000000000000000000000000000000000000000000000000000001f400000000000000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000001bc16d674ec80000000000000000000000000000000000000000000000000000000000009e51b828000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000004449404b7c0000000000000000000000000000000000000000000000001bc16d674ec80000000000000000000000000000074a70a097e7060a1d4e0424651af7b26c500a6c00000000000000000000000000000000000000000000000000000000",
          // "operation": 0,
          // "gasToken": "0x0000000000000000000000000000000000000000",
          // "safeTxGas": 0,
          // "baseGas": 0,
          // "gasPrice": "0",
          // "refundReceiver": "0x0000000000000000000000000000000000000000",
          // "nonce": 26,
          // "executionDate": "2022-10-17T13:05:59Z",
          // "submissionDate": "2022-10-17T13:05:56.529633Z",
          // "modified": "2022-10-17T13:05:59Z",
          // "blockNumber": 15768012,
          // "transactionHash": "0x740fa6a85627d7c55ea80e60b454e460abbb347eda6bf742daa9503bd231218d",
          // "safeTxHash": "0xc708460dece6538e3fc583a37cd419866d76762d98390c553fba0df6c7a6bc4d",
          // "executor": "0x8aFDb350650E659c3d8cB892afBB989b785a172d",
          // "isExecuted": true,
          // "isSuccessful": true,
          // "ethGasPrice": "22677349969",
          // "maxFeePerGas": "38668244675",
          // "maxPriorityFeePerGas": "2000000000",
          // "gasUsed": 172773,
          // "fee": "3918033786194037",
          // "origin": "{\"url\":\"https://app.uniswap.org\",\"name\":\"Uniswap\"}",
          // "dataDecoded": {
          //     "method": "multicall",
          //     "parameters": [
          //         {
          //             "name": "deadline",
          //             "type": "uint256",
          //             "value": "1666013723"
          //         },
          //         {
          //             "name": "data",
          //             "type": "bytes[]",
          //             "value": [
          //                 "0x5023b4df000000000000000000000000a0b86991c6218b36c1d19d4a2e9eb0ce3606eb48000000000000000000000000c02aaa39b223fe8d0a0e5c4f27ead9083c756cc200000000000000000000000000000000000000000000000000000000000001f400000000000000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000001bc16d674ec80000000000000000000000000000000000000000000000000000000000009e51b8280000000000000000000000000000000000000000000000000000000000000000",
          //                 "0x49404b7c0000000000000000000000000000000000000000000000001bc16d674ec80000000000000000000000000000074a70a097e7060a1d4e0424651af7b26c500a6c"
          //             ]
          //         }
          //     ]
          // },
          // "confirmationsRequired": 1,
          // "confirmations": [
          //     {
          //         "owner": "0x8aFDb350650E659c3d8cB892afBB989b785a172d",
          //         "submissionDate": "2022-10-17T13:05:59Z",
          //         "transactionHash": null,
          //         "signature": "0x0000000000000000000000008afdb350650e659c3d8cb892afbb989b785a172d000000000000000000000000000000000000000000000000000000000000000001",
          //         "signatureType": "APPROVED_HASH"
          //     }
          // ],
          // "trusted": true,
          // "signatures": "0x0000000000000000000000008afdb350650e659c3d8cb892afbb989b785a172d000000000000000000000000000000000000000000000000000000000000000001",
          // "transfers": [
          //     {
          //         "type": "ETHER_TRANSFER",
          //         "executionDate": "2022-10-17T13:05:59Z",
          //         "blockNumber": 15768012,
          //         "transactionHash": "0x740fa6a85627d7c55ea80e60b454e460abbb347eda6bf742daa9503bd231218d",
          //         "to": "0x074a70A097e7060A1d4E0424651aF7b26c500A6C",
          //         "value": "2000000000000000000",
          //         "tokenId": null,
          //         "tokenAddress": null,
          //         "tokenInfo": null,
          //         "from": "0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45"
          //     },
          //     {
          //         "type": "ERC20_TRANSFER",
          //         "executionDate": "2022-10-17T13:05:59Z",
          //         "blockNumber": 15768012,
          //         "transactionHash": "0x740fa6a85627d7c55ea80e60b454e460abbb347eda6bf742daa9503bd231218d",
          //         "to": "0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640",
          //         "value": "2643116603",
          //         "tokenId": null,
          //         "tokenAddress": "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
          //         "tokenInfo": {
          //             "type": "ERC20",
          //             "address": "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
          //             "name": "USD Coin",
          //             "symbol": "USDC",
          //             "decimals": 6,
          //             "logoUri": "https://safe-transaction-assets.safe.global/tokens/logos/0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48.png"
          //         },
          //         "from": "0x074a70A097e7060A1d4E0424651aF7b26c500A6C"
          //     }
          // ],
          // "txType": "MULTISIG_TRANSACTION",
          // "status": "completed"
        }
        // console.log('payment metadata', metadata);
        const reqdData = {
          id: txn.safeTxHash,
          payment_id: '',
          sender: txn.confirmations?.[0].owner || '',
          receiver: txn.dataDecoded?.parameters?.[0].value || '',
          dao_id: daoid!,
          amount: txn?.dataDecoded?.parameters?.[1]?.value || '',
          value: value,
          currency: value.currency,
          task_id: '',
          transaction_hash: txn.transactionHash ? txn.transactionHash : txn.safeTxHash,
          initiated_at: dayjs(txn.submissionDate),
          completed_at: txn.executionDate ? dayjs(txn.executionDate) : '',
          created_at: dayjs(txn.submissionDate),
          updated_at: txn.modified ? dayjs(txn.modified) : '',
          payment_type: txn?.payment_type || '',
          created_by: txn.dataDecoded?.confirmations?.[0].owner || '',
          status: txn.status,
          chain_id: 0,
          extra: { ...txn },
        };
        // console.log('payment reqdData', reqdData);
        if (!reqdData.id) return;
        txnInFormat.push(reqdData);
      });
      console.log('payment txn coins', coins);
      console.log('payment txn', txnInFormat);

      setPaymentsRes(txnInFormat || []);
      // if (transactionData?.completed) {
      // }
      // if (transactionData?.pending) {
      // }
    };
    fn();
  }, [providers]);

  useEffect(() => {
    refetch();
    setPaymentsRes(paymentsData?.data || []);
    console.log('payment pend', paymentsData?.data);
  }, [paymentsData, isSuccess, daoid, activeDao, temp]);

  const payments = paymentsRes?.filter((item) => item.status === paymentTab);

  return (
    <>
      <div className="payments-history">
        <header className="payments-history__header">
          <TabNavigation className="payments-history__header-nav">
            {Object.entries(Tabs).map(([name, tab]) => (
              <TabNavigation.Button
                key={tab}
                active={paymentTab === tab}
                onClick={() => setPaymentTab(tab)}
              >
                {name}
              </TabNavigation.Button>
            ))}
          </TabNavigation>
          <Button
            className="payments-history__header-btn"
            color="green"
            // onClick={handleAddPayment}
            onClick={addPayment.toggle}
          >
            <PlusIcon />
            <span>New Payment</span>
          </Button>
        </header>
        {isSuccess && (
          <PaymentsTable
            className="payments-history__table"
            data={payments}
            upcoming={Tabs['Pending Payments'] === paymentTab}
            setTemp={setTemp}
            temp={temp}
          />
        )}
        <PopupBox active={addPayment.active} onClose={addPayment.toggle}>
          <AddPayment onSubmit={handleAddPayment} onClose={addPayment.toggle} />
        </PopupBox>
      </div>
    </>
  );
};

export default PaymentsHistory;
