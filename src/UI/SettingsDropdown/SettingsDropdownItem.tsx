import clsx from 'clsx';

type SettingsDropdownItemProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> & {
  children?: React.ReactNode;
};

const SettingsDropdownItem: React.FC<SettingsDropdownItemProps> = ({
  className,
  children,
}) => {
  return (
    <button className={clsx('settings-dropdown-item', className)}>
      {children}
    </button>
  );
};

export default SettingsDropdownItem;
