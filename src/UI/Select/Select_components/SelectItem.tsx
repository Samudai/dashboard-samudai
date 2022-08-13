import clsx from 'clsx';
import './SelectItem.scss';

type SelectItemProps = React.DetailedHTMLProps<React.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement>;

const SelectItem: React.FC<SelectItemProps> = ({ className, children, ...props }) => {
  return (
    <li className={clsx("ui-select-item", className)} {...props}>
      {children}
    </li>
  );
}

export default SelectItem;