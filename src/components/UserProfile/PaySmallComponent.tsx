import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Auth, Payout } from '@samudai_xyz/gateway-consumer-types';
import { Gnosis, GnosisTypes } from '@samudai_xyz/web3-sdk';
import axios from 'axios';
import { ethers } from 'ethers';
import { selectProvider } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import Button from 'ui/@buttons/Button/Button';
import { cutText } from 'utils/format';
import { parcelSign } from 'utils/parcelUtils';
import { toast } from 'utils/toast';

interface props {
  payout: Payout;
  setState: React.Dispatch<React.SetStateAction<Payout[]>>;
  state: Payout[];
}
const PaySmallComponent: React.FC<props> = ({ payout, state, setState }) => {
  const providerEth = useTypedSelector(selectProvider);
  const [safeOwners, setSafeOwners] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const { daoid } = useParams();

  useEffect(() => {
    getSafeOwners();
  }, []);

  const getSafeOwners = async () => {
    try {
      if (payout.provider.provider_type === 'gnosis') {
        if (!!providerEth && !!payout.provider.chain_id) {
          const value = new Gnosis(providerEth, payout.provider.chain_id);
          const res = (await value.getSafeOwners(payout.provider.address)) as string[];
          if (!res) {
            toast('Failure', 5000, 'Something went wrong', '')();
          }
          if (res.length > 0) {
            setSafeOwners(res);
          }
        }
      }
    } catch (err) {
      //toast
      toast('Failure', 5000, 'You are not a safe owner', '')();
    }
  };

  const handlePay = async () => {
    setLoading(true);
    try {
      let chainId: number = await providerEth!
        .getNetwork()
        .then((network) => network.chainId);
      let transaction_hash:
        | GnosisTypes.SafeTransactionResponse
        | GnosisTypes.ErrorResponse = {} as GnosisTypes.SafeTransactionResponse;
      let proposalId = '';
      let hash = '';

      if (payout.provider.provider_type === 'gnosis') {
        if (chainId === payout.provider.chain_id) {
          const sdkVale = new Gnosis(providerEth!, chainId);
          transaction_hash = (await (sdkVale as Gnosis).createSingleGnosisTx(
            payout.receiver_address,
            ethers.utils.parseEther(payout.payout_amount.toString()).toString(),
            payout.safe_address,
            payout?.token_address!
          )) as GnosisTypes.SafeTransactionResponse;
          setLoading(false);
        } else {
          setLoading(false);
          await window.ethereum!.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: ethers.utils.hexValue(payout?.provider.chain_id!) }],
          });
          return;
        }
      } else if (payout.provider.provider_type === 'parcel') {
        setLoading(false);
        if (chainId !== payout.provider.chain_id) {
          await window.ethereum!.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: ethers.utils.hexValue(payout?.provider.chain_id!) }],
          });
          return;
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
              chainId: payout?.provider.chain_id,
              safeAddress: payout?.safe_address,
              txData: {
                proposalName: 'samudaiTransaction',
                description: 'Transaction from samudai',
                disbursement: [
                  {
                    token_address: payout.token_address,
                    amount: payout?.payout_amount,
                    address: payout?.receiver_address,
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
          setLoading(false);
        }
      }
    } catch (err: any) {
      //toast
      setLoading(false);
      toast('Failure', 5000, 'Something went wrong', err?.message)();
    }
  };

  return (
    <div
      style={{
        marginTop: '50px',
        minWidth: '30px',
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ marginTop: '7px', marginRight: '40px', color: 'white' }}>
        {cutText(payout.receiver_address || '', 20)} {payout?.payout_currency}{' '}
        {payout?.payout_amount}
      </div>

      <Button
        // className={clsx(styles.add - payments__complete - btn, styles.marginTop)}
        color="green"
        style={{
          width: '70px',
          marginRight: '0',
          marginLeft: '10px',
        }}
        disabled={loading}
        onClick={() => {
          // onClose();
          handlePay();
        }}
      >
        <span>{loading ? 'Paying' : 'Pay'}</span>
      </Button>
    </div>
  );
};

export default PaySmallComponent;
