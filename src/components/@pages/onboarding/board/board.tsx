import React from 'react';
import clsx from 'clsx';
import styles from './board.module.scss';
import BackButton from 'components/@signup/elements/BackButton/BackButton';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';

interface BoardProps {
  className?: string;
  children?: React.ReactNode;
  suptitle?: string;
  title: string;
  icon: string;
  onBack?: () => void;
}

const Board: React.FC<BoardProps> = ({ children, className, suptitle, title, icon, onBack }) => {
  return <div className={clsx(styles.board, className)}>
    {onBack && <BackButton onClick={onBack} />}
    <PopupTitle 
      suptitle={suptitle}
      title={title}
      icon={icon}
    />
    {children}
  </div>;
};

export default Board;
