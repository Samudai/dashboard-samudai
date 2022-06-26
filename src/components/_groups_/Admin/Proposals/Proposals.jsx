import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import proposalsData from '@/mockup/proposals.json';
import ProposalsItem from './ProposalsItem';
import './Proposals.scss';

const Proposals = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("proposals", className)}>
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
