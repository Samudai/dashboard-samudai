import { useEffect, useState } from 'react';
import axios from 'axios';
import { selectProvider, selectStreamId } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import { ceramicInit } from 'utils/ceramic/ceramic';
import { getVerifiableCredentials } from 'utils/ceramic/verifiableCreds';
import { toast } from 'utils/toast';
import '../styles/EarnedBadges.scss';

const EarnedBadges: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const streamId = useTypedSelector(selectStreamId);
  const providerEth = useTypedSelector(selectProvider);
  const fetchBadges = async () => {
    const { data } = await axios.get<any[]>('/mockup/earned-badges.json');
    setData(data);
  };

  useEffect(() => {
    const fun = async () => {
      try {
        // const signer = providerEth?.getSigner();
        // const ceramic = await ceramicInit(signer!);
        // const res = await getVerifiableCredentials(ceramic!, streamId);
        // console.log(res);
        // setData(
        //   (res || []).map((val: { issuanceDate: any; badges: { badgePhoto: any } }) => {
        //     return {
        //       id: val.issuanceDate,
        //       icon: val.badges?.badgePhoto || '/img/icons/badge-1.svg',
        //     };
        //   })
        // );
        // toast('Success', 5000, 'Successfully fetched earned badges', '')();
        setData([]);
      } catch (err: any) {
        toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
      }
    };
    fun();
  }, []);

  return (
    <Block className="earned-badges">
      <Block.Header>
        <Block.Title>Earned Badges</Block.Title>
      </Block.Header>
      <Block.Scrollable className="earned-badges__content">
        {data.length > 0 ? (
          <ul className="earned-badges__list">
            {data.slice(0, 5).map((item) => (
              <li className="earned-badges__item" key={item.id}>
                <img src={item.icon} alt="icon" />
                {/* <p className="earned-badges__value">{item.value}</p> */}
              </li>
            ))}
          </ul>
        ) : (
          <ul className="earned-badges__list__empty">
            <p className="earned-badges__empty">No Badges on Samudai yet</p>
          </ul>
        )}
      </Block.Scrollable>
    </Block>
  );
};

export default EarnedBadges;
