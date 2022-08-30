import clsx from 'clsx';
import './Button.scss';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  color?: 'orange' | 'green' | 'blue' | 'yellow' | 'lavender' | 'gray' | 'white' | 'black';
  type?: 'submit' | 'reset' | 'button';
  className?: string;
  children?: React.ReactNode;
};

const Button: React.FC<ButtonProps> = ({
  color = 'orange',
  type = 'button',
  className,
  children,
  ...props
}) => {
  return (
    <button {...props} type={type} className={clsx('button', color, className)}>
      {children}
    </button>
  );
};
export default Button;
