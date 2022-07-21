import clsx from "clsx";
import styles from './SkeletonContainer.module.scss';

type SkeletonContainerProps = {
  className?: string;
  children: React.ReactNode;
};

const SkeletonContainer: React.FC<SkeletonContainerProps> = ({ className, children }) => (
  <div className={clsx(styles.root, className)}>
    {children}
  </div>
);

export default SkeletonContainer;
