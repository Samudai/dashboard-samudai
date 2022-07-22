import clsx from "clsx";
import styles from './SkeletonContainer.module.scss';

type SkeletonContainerProps = {
  className?: string;
  afterStart?: JSX.Element;
  beforeEnd?: JSX.Element;
  component?: keyof JSX.IntrinsicElements;
  skeleton: JSX.Element;
  loading: boolean;
  children: React.ReactNode;
};

const SkeletonContainer: React.FC<SkeletonContainerProps> = ({ 
  className, 
  loading, 
  afterStart,
  beforeEnd,
  skeleton, 
  component: Component = "div",
  children 
}) => (
  <Component className={clsx(loading && styles.root, className)}>
    {afterStart}
    {loading && skeleton ? skeleton : children}
    {beforeEnd}
  </Component>
);

export default SkeletonContainer;
