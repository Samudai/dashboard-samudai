import clsx from 'clsx';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import './NavButton.scss';

type NavButtonProps = React.HTMLAttributes<HTMLButtonElement> & {
  type?: 'prev' | 'next';
  className?: string;
};

const NavButton: React.FC<NavButtonProps> = ({ type = 'prev', className, ...props }) => {
  return (
    <button {...props} className={clsx('nav-button', type, className)}>
      <ArrowLeft />
    </button>
  );
};

export default NavButton;
