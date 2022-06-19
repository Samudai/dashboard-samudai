import React from 'react';
import Block from '@components/Block/Block';
import Button from '@ui/Button/Button';
import './Proposals.scss';
import PlusIcon from '@ui/SVG/PlusIcon';

const Proposals = (props) => {
  return (
    <Block className="proposals">
      <Block.Header className="proposals__header">
        <Block.Title>Recent Proposals</Block.Title>
        <div className="proposals__header-right">
          <Button className="proposals__header-btn">
            <PlusIcon />
            Add new
          </Button>
          <Block.Detail />
        </div>
      </Block.Header>
      <Block.Scrollable>

      </Block.Scrollable>
    </Block>
  );
};

export default Proposals;
