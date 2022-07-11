import clsx from 'clsx';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import './NavButton.scss';

type NavButtonProps = {
  type?: 'prev' | 'next';
  className?: string;
} & React.HTMLAttributes<HTMLButtonElement>;

const NavButton: React.FC<NavButtonProps> = ({ type = 'prev', className, ...props }) => {
  return (
    <button {...props} className={clsx('nav-button', type, className)}>
      <ArrowLeft />
    </button>
  );
};

export default NavButton;
