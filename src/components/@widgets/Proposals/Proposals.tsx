import { useEffect, useState } from 'react';
import axios from 'axios';
import Block from 'components/Block/Block';
import Button from 'ui/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import ProposalsItem from './ProposalsItem';
import './Proposals.scss';

const Proposals: React.FC = () => {
  const [data, setData] = useState<any[]>([]);

  const fetchProposals = async () => {
    const { data } = await axios.get('/mockup/proposals.json');
    setData(data);
  };

  useEffect(() => {
    fetchProposals();
  }, []);

  return (
    <Block className="proposals">
      <Block.Header className="proposals__header">
        <Block.Title>Recent Proposals</Block.Title>
        <Button className="proposals__header-btn">
          <PlusIcon />
          Add new
        </Button>
      </Block.Header>
      <Block.Scrollable className="proposals__list" component="ul">
        {data.map(ProposalsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Proposals;
