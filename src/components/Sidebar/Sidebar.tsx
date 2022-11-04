import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SidebarDao from './elements/SidebarDao';
import SidebarOverview from './elements/SidebarOverview';
import clsx from 'clsx';
import { selectApp } from 'store/features/app/slice';
import { setMemberData } from 'store/features/common/slice';
import {
  useGetMemberByIdMutation,
  useLazyGetConnectionsByMemberIdQuery,
} from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Magnifier from 'ui/SVG/Magnifier';
import LogoutIcon from 'ui/SVG/logout.icon';
import { getMemberId } from 'utils/utils';
import './styles/Sidebar.scss';

interface SidebarProps {
  mini?: boolean;
  className?: string;
  onFocus?: (focus: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mini, className, onFocus }) => {
  const [fetchUserProfile] = useGetMemberByIdMutation();
  const [getConnections] = useLazyGetConnectionsByMemberIdQuery();
  const dispatch = useTypedDispatch();
  const memberId = getMemberId();
  const navigate = useNavigate();
  const { daoid } = useParams();
  const [connections, setConnections] = useState<any[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const { sidebarActive } = useTypedSelector(selectApp);
  const onChangeSearchValue = ({
    target: { value },
  }: React.ChangeEvent<HTMLInputElement>) => setSearchValue(value);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/signup');
  };

  useEffect(() => {
    const fn = async () => {
      const member = await fetchUserProfile({
        member: {
          type: 'member_id',
          value: memberId,
        },
      }).unwrap();
      const connData = await getConnections(memberId).unwrap();
      // const connectionsData = [...rData?.data.connections, ...sData?.data.connections];
      dispatch(
        setMemberData({ member: member.data!.member, connections: connData.data })
      );
    };
    fn();
  }, []);

  return sidebarActive ? (
    <aside className={clsx('sidebar', className, { mini })}>
      <header className="sidebar__header">
        <img
          src={require('images/logo.png')}
          alt="logo"
          style={{ cursor: 'pointer' }}
          onClick={() => navigate(`/${daoid}/dashboard/1`)}
        />
      </header>
      <div className="sidebar__search">
        <div className="sidebar-search">
          <Magnifier className="sidebar-search__magnifier" />
          <input
            type="text"
            className="sidebar-search__input"
            placeholder="Keyword"
            name="search"
            value={searchValue}
            onChange={onChangeSearchValue}
            onFocus={() => onFocus?.(true)}
            onBlur={() => onFocus?.(false)}
          />
        </div>
      </div>
      <div className="sidebar__dao">
        <SidebarDao mini={mini} />
      </div>
      <div className="sidebar__overview">
        <SidebarOverview />
      </div>
      <button className="sidebar__logout" onClick={handleLogout}>
        <LogoutIcon />
        <span>Logout</span>
      </button>
    </aside>
  ) : null;
};

export default Sidebar;
