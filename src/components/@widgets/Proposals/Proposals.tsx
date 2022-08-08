import { useEffect, useState } from 'react';
import ProposalsSkeleton from './partials/ProposalsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import Button from 'ui/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import ProposalsItem from './ProposalsItem';
import './Proposals.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const Proposals: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get('/mockup/proposals.json');
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="proposals">
      <Block.Header className="proposals__header">
        <Block.Title>Recent Proposals</Block.Title>
        <Button className="proposals__header-btn" disabled={loading}>
          <PlusIcon />
          Add new
        </Button>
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
  );
};

export default Proposals;
