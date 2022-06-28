import React from 'react';
import Block from '@components/Block/Block';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import proposalsData from '@/mockup/proposals.json';
import ProposalsItem from './ProposalsItem';
import './Proposals.scss';

const Proposals = (props = {}) => {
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
        {proposalsData.map(ProposalsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Proposals;
