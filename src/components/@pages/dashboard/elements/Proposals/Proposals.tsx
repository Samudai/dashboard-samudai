import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Snapshot } from '@samudai_xyz/web3-sdk';
import axios from 'axios';
import { selectActiveDao, selectProvider } from 'store/features/common/slice';
import { useLazyGetDaoQuery } from 'store/services/Dao/dao';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import ProposalsPopup from 'components/@pages/dashboard/popups/Proposal/ProposalsPopup';
import ConnectSnapchat from 'components/@pages/settings/connects/ConnectSnapchat';
import styles1 from 'components/@pages/settings/styles/IntegrationsConnectItem.module.scss';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import ProposalsItem from './ProposalsItem';
import ProposalsSkeleton from './ProposalsSkeleton';
import '../../styles/Proposals.scss';
import styles from '../../styles/Reviews.module.scss';

const Proposals: React.FC = () => {
  const proposalsPopup = usePopup();
  const [getDao] = useLazyGetDaoQuery();
  const { daoid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const providerEth = useTypedSelector(selectProvider);
  const connectSnapshot = usePopup();

  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    let chainId: number = await providerEth!
      .getNetwork()
      .then((network) => network.chainId);

    const localData = localStorage.getItem('signUp');
    const parsedData = !!localData && JSON.parse(localData);
    const member_id = !!parsedData && parsedData.member_id;
    const response = await getDao(member_id).unwrap();
    const daoData = response?.data?.find((val) => val.dao_id === daoid);
    const snap = new Snapshot(daoData?.snapshot || '', chainId!, providerEth!);
    localStorage.setItem('daoData', daoData?.snapshot!);
    const recentVal = await snap.getRecentProposals();
    console.log('recentVal:', recentVal);
    setData(recentVal.data.proposals);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <React.Fragment>
      <Block className="proposals">
        <Block.Header className="proposals__header">
          <Block.Title>Recent Proposals</Block.Title>
          <div className="proposals__header-right">
            <Block.Link
              className="proposals__header-link"
              onClick={proposalsPopup.open}
            />
          </div>
        </Block.Header>
        <Block.Scrollable>
          <Skeleton
            className="proposals__list"
            component="ul"
            loading={loading}
            skeleton={<ProposalsSkeleton />}
          >
            {data.length > 0 ? (
              data.slice(0, 5).map(ProposalsItem)
            ) : (
              <button className={styles.reviewsPreviewBtn} onClick={connectSnapshot.open}>
                <span>Connect Snapshot</span>
              </button>
            )}
          </Skeleton>
        </Block.Scrollable>
      </Block>
      <ProposalsPopup
        active={proposalsPopup.active}
        onClose={proposalsPopup.close}
        data={data.length > 0 ? data : []}
      />
      <PopupBox active={connectSnapshot.active} onClose={connectSnapshot.close}>
        <Popup className={styles1.popup}>
          <ConnectSnapchat fetch1={fetchData} />
        </Popup>
      </PopupBox>
    </React.Fragment>
  );
};

export default Proposals;
