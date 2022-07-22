import { useEffect, useState } from 'react';
import ProposalsSkeleton from './elements/ProposalsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import { Block, SkeletonContainer } from 'components';
import Button from 'ui/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import ProposalsItem from './ProposalsItem';
import './Proposals.scss';

const Proposals: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    await new Promise((res) => {});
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
        <SkeletonContainer
          className="proposals__list"
          component="ul"
          loading={loading}
          skeleton={<ProposalsSkeleton />}
        >
          {data.map(ProposalsItem)}
        </SkeletonContainer>
      </Block.Scrollable>
    </Block>
  );
};

export default Proposals;
