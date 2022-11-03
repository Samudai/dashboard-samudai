import clsx from 'clsx';
import MarkIcon from 'ui/SVG/MarkIcon';
import './Checkbox.scss';

interface CheckboxProps {
  className?: string;
  active: boolean;
  value?: any;
  variant?: 'filled' | 'outlined';
  onClick?: (value: any) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
  value,
  active,
  variant,
  onClick,
  className,
}) => {
  const onChecked = () => {
    if (onClick) {
      onClick(value);
    }
  };
  return (
    <div
      className={clsx(
        'ui-checkbox',
        { '--checked': active },
        variant || 'filled',
        className
      )}
      onClick={onChecked}
    >
      <MarkIcon />
    </div>
  );
};

export default Checkbox;
