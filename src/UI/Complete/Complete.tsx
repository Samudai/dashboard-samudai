import clsx from 'clsx';
import MarkIcon from 'ui/SVG/MarkIcon';
import styles from './Complete.module.scss';

interface CompleteProps {
  className?: string
}

const Complete: React.FC<CompleteProps> = ({ className }) => {
  return (
    <div className={clsx(styles.root, className)}>
      <MarkIcon />
    </div>
  );
}

export default Complete;