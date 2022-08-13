import clsx from "clsx";

type SelectItem = React.DetailedHTMLProps<React.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement>;

const SelectItem: React.FC<SelectItem> = ({ className, children, ...props }) => {
  return (
    <li className={clsx("ui-select-body-item", className)} {...props}>
      {children}
    </li>
  );
}

export default SelectItem;