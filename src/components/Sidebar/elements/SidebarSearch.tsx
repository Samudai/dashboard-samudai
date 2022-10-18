import React from 'react';
import clsx from 'clsx';
import { toggleExtendedSidebar } from 'store/features/app/slice';
import { useTypedDispatch } from 'hooks/useStore';
import Magnifier from 'ui/SVG/Magnifier';
import '../styles/SidebarSearch.scss';

type SidebarSearchProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
  active?: boolean;
};

const SidebarSearch: React.FC<SidebarSearchProps> = ({
  className,
  active,
  ...inputProps
}) => {
  const dispatch = useTypedDispatch();

  const handleOpen = () => {
    if (active) {
      dispatch(toggleExtendedSidebar(true));
    }
  };

  return (
    <div className={clsx('sidebar-search', className)} onClick={handleOpen}>
      <Magnifier className="sidebar-search__magnifier" />
      <input type="text" className="sidebar-search__input" {...inputProps} />
    </div>
  );
};

export default SidebarSearch;
