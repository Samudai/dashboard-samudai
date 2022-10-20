import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProposalsDetails from '../../popups/Proposal/ProposalsDetails';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { Snapshot } from '@samudai_xyz/web3-sdk';
import axios from 'axios';
import {
  selectAccess,
  selectActiveDao,
  selectProvider,
} from 'store/features/common/slice';
import { useLazyGetDaoQuery } from 'store/services/Dao/dao';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import ProposalsPopup from 'components/@pages/dashboard/popups/Proposal/ProposalsPopup';
import ConnectSnapshot from 'components/@pages/settings/connects/ConnectSnapshot';
import styles1 from 'components/@pages/settings/styles/IntegrationsConnectItem.module.scss';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import { toast } from 'utils/toast';
import ProposalView from './ProposalView';
import ProposalsItem from './ProposalsItem';
import ProposalsSkeleton from './ProposalsSkeleton';
import '../../styles/Proposals.scss';
import styles from '../../styles/Reviews.module.scss';

const Proposals: React.FC = () => {
  const proposalsPopup = usePopup();
  const connectSnapshot = usePopup();
  const detailsPopup = usePopup();
  const [getDao] = useLazyGetDaoQuery();
  const { daoid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const providerEth = useTypedSelector(selectProvider);

  const access = useTypedSelector(selectAccess) === AccessEnums.AccessType.MANAGE_DAO;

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
    const snap = new Snapshot(daoData?.snapshot || '');
    localStorage.setItem('daoData', daoData?.snapshot!);
    const recentVal = await snap.getRecentProposals();
    console.log('recentVal:', recentVal);
    setData(recentVal.data.proposals);
  });

  useEffect(() => {
    fetchData();
  }, []);

  const handleView = () => {
    detailsPopup.open();
  };

  return (
    <React.Fragment>
      <Block className="proposals">
        <Block.Header className="proposals__header">
          <Block.Title>Recent Proposals</Block.Title>
          <div className="proposals__header-right">
            <Button color="orange" className="proposals__header-add">
              <PlusIcon />
              <span>Add new</span>
            </Button>
            <Block.Link
              className="proposals__header-link"
              onClick={proposalsPopup.open}
            />
          </div>
        </Block.Header>
        <ProposalView
          title="Request for verification of ABToken"
          status="Pending"
          onDetails={handleView}
        />
        <ProposalView
          title="Request for verification of ABToken Request for verification of ABToken Request for verification of ABToken"
          status="Passed"
          onDetails={handleView}
        />
        <ProposalView
          title="Request for verification of ABToken"
          status="Failed"
          onDetails={handleView}
        />
        <ProposalView
          title="Request for verification of ABToken"
          status="Pending"
          onDetails={handleView}
        />
        {data.length > 0 ? (
          <Block.Scrollable>
            <Skeleton
              className="proposals__list"
              component="ul"
              loading={loading}
              skeleton={<ProposalsSkeleton />}
            >
              {data.slice(0, 5).map(ProposalsItem)}
            </Skeleton>
          </Block.Scrollable>
        ) : access ? (
          <button className={styles.reviewsPreviewBtn} onClick={connectSnapshot.open}>
            <span>Connect Snapshot</span>
          </button>
        ) : (
          <button
            className={styles.reviewsPreviewBtn}
            onClick={toast(
              'Attention',
              5000,
              'Access Error',
              `You don't have access to edit this page. Please contact the Admin to edit or give you access`
            )}
          >
            <span>Contact Admin to connect Snapshot</span>
          </button>
        )}
      </Block>
      <ProposalsPopup
        active={proposalsPopup.active}
        onClose={proposalsPopup.close}
        data={data.length > 0 ? data : []}
      />
      <PopupBox active={connectSnapshot.active} onClose={connectSnapshot.close}>
        <Popup className={styles1.popup}>
          <ConnectSnapshot fetch1={fetchData} />
        </Popup>
      </PopupBox>
      <PopupBox active={detailsPopup.active} onClose={detailsPopup.close}>
        <ProposalsDetails createAvailable={false} onClose={detailsPopup.close} />
      </PopupBox>
    </React.Fragment>
  );
};

export default Proposals;
