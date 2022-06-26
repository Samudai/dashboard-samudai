import React from 'react';
import cn from 'classnames';
import BlockHeader from './comps/BlockHeader';
import BlockTitle from './comps/BlockTitle';
import BlockDetail from './comps/BlockDetail';
import BlockScrollable from './comps/BlockScrollable';
import './Block.scss';

const Block = ({ className, children, ...props }) => {
  return (
    <div {...props} className={cn("block", className)}>
      {children}
    </div>
  );
}

Block.Title = BlockTitle;
Block.Header = BlockHeader;
Block.Detail = BlockDetail;
Block.Scrollable = BlockScrollable;

export default Block;