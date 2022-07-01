import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import ProposalsItem from './ProposalsItem';
import { $get } from '@/http/$axios';
import './Proposals.scss';

const Proposals = (props = {}) => {
  const [data, setData] = useState([]);

  const fetchProposals = async () => {
    const {data} = await $get('./mockup/proposals.json');
    setData(data);
  };

  useEffect(() => {
    fetchProposals();
  }, []);

  return (
    <Block {...props} className="proposals">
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
