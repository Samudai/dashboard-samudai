import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Select, { components } from 'react-select';
import SidebarDao from './elements/SidebarDao';
import SidebarOverview from './elements/SidebarOverview';
import clsx from 'clsx';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import { members } from 'root/members';
import { selectApp } from 'store/features/app/slice';
import { setMemberData } from 'store/features/common/slice';
import {
  useGetMemberByIdMutation,
  useLazyGetConnectionsByMemberIdQuery,
} from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Highlighter from 'ui/Highlighter/Highlighter';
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
        <Magnifier className='sidebar__searchMagnifier' />
        <Select
          value={null}
          inputValue={searchValue}
          onInputChange={setSearchValue}
          classNamePrefix="rs"
          placeholder="Keyword"
          styles={{
            ...selectStyles,
            control: (base, state) => ({
              ...selectStyles.control?.(base, state),
              minWidth: mini ? 60 : 'auto',
              maxWidth: mini ? 60 : '100%',
              backgroundColor: colors.black,
            }),
            input: (base, state) => ({
              ...selectStyles.input?.(base, state),
              color: colors.white,
            }),
            menu: (base, state) => ({
              ...selectStyles.menu?.(base, state),
              backgroundColor: '#1C1C1C',
            }),
            menuList: (base, state) => ({
              ...selectStyles.menuList?.(base, state),
              paddingBlock: 12,
            }),
            option: (base, state) => ({
              ...selectStyles.option?.(base, state),
              borderRadius: 15,
              ':last-child': { borderRadius: 15 },
            }),
            valueContainer: (base, state) => ({
              ...selectStyles.valueContainer?.(base, state),
              paddingLeft: 30,
            }),
            dropdownIndicator: () => ({ display: 'none' }),
          }}
          className="sidebar__select"
          options={members}
          formatOptionLabel={(candidat) => (
            <React.Fragment>
              <div className="sidebar__selectItemImg">
                <img src={candidat.profile_picture} alt="avatar" className="img-cover" />
              </div>
              <p className="sidebar__selectItemName">
                <Highlighter search={searchValue} text={candidat.username} />
              </p>
            </React.Fragment>
          )}
        />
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
