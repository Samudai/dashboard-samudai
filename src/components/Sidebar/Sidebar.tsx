import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getMemberByIdResponse } from '../../store/services/userProfile/model';
import SideBarLogout from './elements/SideBarLogout';
import SidebarDao from './elements/SidebarDao';
import SidebarNewProject from './elements/SidebarNewProject';
import SidebarOverview from './elements/SidebarOverview';
import SidebarSearch from './elements/SidebarSearch';
import SidebarTheme from './elements/SidebarTheme';
import clsx from 'clsx';
import { selectApp } from 'store/features/app/slice';
import { setMemberData } from 'store/features/common/slice';
import {
  useGetMemberByIdMutation,
  useLazyGetConnectionsByMemberIdQuery,
} from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import Logout from 'ui/SVG/Logout';
import { getMemberId } from 'utils/utils';
import './styles/Sidebar.scss';

interface SidebarProps {
  mini?: boolean;
  className?: string;
  onToggle?: (action: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mini, className, onToggle }) => {
  const [fetchUserProfile] = useGetMemberByIdMutation();
  const dispatch = useTypedDispatch();
  const memberId = getMemberId();
  const navigate = useNavigate();
  const { daoid } = useParams();
  const [getConnections] = useLazyGetConnectionsByMemberIdQuery();
  const [connections, setConnections] = useState<any[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const { sidebarActive } = useTypedSelector(selectApp);
  const onChangeSearchValue = ({
    target: { value },
  }: React.ChangeEvent<HTMLInputElement>) => setSearchValue(value);

  const handleLogout = () => {
    localStorage.clear();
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
    <aside
      className={clsx('sidebar', className, { mini })}
      onMouseEnter={(e) => onToggle && onToggle(true)}
      onMouseLeave={(e) => onToggle && onToggle(false)}
    >
      <header className="sidebar__header">
        <img
          src={require('images/logo.png')}
          alt="logo"
          style={{ cursor: 'pointer' }}
          onClick={() => navigate(`/${daoid}/dashboard/1`)}
        />
        {/* <button className="sidebar__toggle" onClick={(e) => onToggle && onToggle(true)}>
          <ArrowLeftIcon />
        </button> */}
      </header>
      <div className="sidebar__search">
        <SidebarSearch
          active={!!mini}
          placeholder="Keyword"
          name="search"
          value={searchValue}
          onChange={onChangeSearchValue}
        />
      </div>
      <div className="sidebar__dao">
        <SidebarDao />
      </div>
      <div className="sidebar__overview">
        <SidebarOverview />
      </div>
      {/* <div className="sidebar__theme">
        <SidebarTheme />
      </div>
      <div className="sidebar__newproject">
        <SidebarNewProject />
      </div> */}
      <div></div>
      <div></div>

      <div className="sidebar__newproject">
        <SideBarLogout />
      </div>
    </aside>
  ) : null;
};

export default Sidebar;
