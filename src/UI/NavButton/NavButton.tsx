import clsx from 'clsx';
import ArrowLeft from 'ui/SVG/ArrowLeft';
import './NavButton.scss';

type NavButtonProps = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> & {
  variant?: 'prev' | 'next';
  className?: string;
};

const NavButton: React.FC<NavButtonProps> = ({
  variant = 'prev',
  className,
  ...props
}) => {
  return (
    <button {...props} className={clsx('nav-button', variant, className)}>
      <ArrowLeft />
    </button>
  );
};

export default NavButton;
