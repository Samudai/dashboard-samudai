import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProposals } from '@/store/widgetFeatures/proposals/proposalsAsync';
import { clearProposalsData } from '@/store/widgetFeatures/proposals/proposalsSlice';
import { getProposalsState } from '@/store/widgetFeatures/selectors';
import Block from '@components/Block/Block';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import ProposalsItem from './ProposalsItem';
import './Proposals.scss';

const Proposals = (props = {}) => {
  const { data } = useSelector(getProposalsState);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProposals());
    return () => dispatch(clearProposalsData());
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
