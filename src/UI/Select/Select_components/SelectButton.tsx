import clsx from 'clsx';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import './SelectButton.scss';

type SelectButtonProps = {
  arrow?: boolean;
} & React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

const SelectButton: React.FC<SelectButtonProps> = ({
  className,
  children,
  arrow,
  ...props
}) => {
  return (
    <button {...props} className={clsx('ui-select-button', className)} type="button">
      <div className="ui-select-button__content">
        {children}
      </div>
      {arrow && (
        <div className="ui-select-button__arrow">
          <ArrowLeftIcon />
        </div>
      )}
    </button>
  );
};

export default SelectButton;
