import React, { useEffect, useState } from 'react';
import axios from 'axios';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import ProposalsPopup from 'components/@pages/dashboard/popups/Proposal/ProposalsPopup';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import ProposalsItem from './ProposalsItem';
import ProposalsSkeleton from './ProposalsSkeleton';
import '../../styles/Proposals.scss';

const Proposals: React.FC = () => {
  const proposalsPopup = usePopup();
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get('/mockup/proposals.json');
    setData(data);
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
            <Button className="proposals__header-btn" disabled={loading}>
              <PlusIcon />
              Add new
            </Button>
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
            {data.map(ProposalsItem)}
          </Skeleton>
        </Block.Scrollable>
      </Block>
      <ProposalsPopup
        active={proposalsPopup.active}
        onClose={proposalsPopup.close}
        data={data}
      />
    </React.Fragment>
  );
};

export default Proposals;
