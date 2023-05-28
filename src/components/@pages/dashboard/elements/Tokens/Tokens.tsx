import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { GnosisFetch } from '@samudai_xyz/web3-sdk';
import { GnosisTypes } from '@samudai_xyz/web3-sdk';
import { useLazyGetDefaultProviderQuery } from 'store/services/payments/payments';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import TokensItem from './TokensItem';
import '../../styles/Tokens.scss';
import Button from 'ui/@buttons/Button/Button';

const Tokens: React.FC = () => {
    const [defaultProvider] = useLazyGetDefaultProviderQuery();
    const [loading, setLoading] = useState<boolean>(false);
    const { daoid } = useParams();

    const [data, setData] = useState<any[]>([]);

    useEffect(() => {
        const fun = async () => {
            try {
                const res = await defaultProvider(daoid!, true).unwrap();
                setLoading(true);
                const gnosis = new GnosisFetch(res.data?.address!, res.data?.chain_id!);
                const bal = await gnosis.getSafeBalance();
                console.log(bal);
                const balance = bal as GnosisTypes.SafeBalanceUsdResponse[];
                console.log('token', balance);
                if (!!bal) {
                    console.log('balance', balance);
                    balance.sort(
                        ({ fiatBalance: a }, { fiatBalance: b }) => parseFloat(b) - parseFloat(a)
                    );
                    setData([{ 1: 'token', 2: 'Price', 3: 'Balance', title: true }, ...balance]);
                    console.log('useData', data);
                    setLoading(false);
                }
            } catch (err) {
                console.error(err);
            }
        };

        fun();
    }, [daoid]);

    return (
        <Block className="tokens">
            <Block.Header>
                <Block.Title>Tokens</Block.Title>
            </Block.Header>
            {data.length > 0 ? (
                <Block.Scrollable className="tokens__content">
                    <Skeleton
                        className="tokens__list"
                        component="ul"
                        loading={false}
                        skeleton={<TokensItem />}
                    >
                        {data.length > 1 && data.map(TokensItem)}
                    </Skeleton>
                </Block.Scrollable>
            ) : (
              <div className='token-empty'>
                  <p className="token-empty__block">
                    <span />
                    <span />
                    <span />
                    <span />
                  </p>

                  <p className="token-empty__text">
                      Connect your Wallet to know your Tokens.
                  </p>

                  <Button
                      className="token-empty__connectBtn"
                      color="orange-outlined"
                  >
                      <span>Connect Wallet</span>
                  </Button>
              </div>
            )}
        </Block>
    );
};

export default Tokens;
