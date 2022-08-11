import React, { useEffect, useState } from 'react';
import ProposalsSkeleton from './partials/ProposalsSkeleton';
import axios from 'axios';
import { toggleProposalsPopup } from 'store/features/popup/slice';
import useRequest from 'hooks/useRequest';
import { useTypedDispatch } from 'hooks/useStore';
import ProposalsPopup from 'components/@popups/ProposalsPopup/ProposalsPopup';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import Button from 'ui/Button/Button';
import LinkArrowIcon from 'ui/SVG/LinkArrowIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import ProposalsItem from './ProposalsItem';
import './Proposals.scss';

const Proposals: React.FC = () => {
  const dispatch = useTypedDispatch();
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get('/mockup/proposals.json');
    setData(data);
  });

  const showAllProposals = () => {
    dispatch(toggleProposalsPopup(true));
  };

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
            <Block.Link className='proposals__header-link' onClick={showAllProposals} />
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
      <ProposalsPopup data={data} />
    </React.Fragment>
  );
};

export default Proposals;
