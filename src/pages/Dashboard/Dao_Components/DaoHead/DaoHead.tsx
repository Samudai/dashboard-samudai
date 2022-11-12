import { useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import DaoView from '../DaoViewBtn/DaoViewBtn';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types/';
import routes from 'root/router/routes';
import {
  selectAccess,
  selectAccessList,
  selectActiveDaoName,
} from 'store/features/common/slice';
import { selectDaoViewActive, togglePrivateView } from 'store/features/dao/slice';
import {
  useCreateInviteMutation,
  useLazyGetDaoByDaoIdQuery,
} from 'store/services/Dao/dao';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AddWidget from 'components/@popups/AddWidget/AddWidget';
import CollaborateRequest from 'components/@popups/CollaborateRequest/CollaborateRequest';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import SharePopUp from 'components/UserProfile/InviteMembersPopUp';
import Button from 'ui/@buttons/Button/Button';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import CollaborateIcon from 'ui/SVG/CollaborateIcon';
import PeopleIcon from 'ui/SVG/PeopleIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import WalletIcon from 'ui/SVG/WalletIcon';
import Switch from 'ui/Switch/Switch';
import { getMemberId } from 'utils/utils';
import './DaoHead.scss';

const DaoHead: React.FC = () => {
  const addWidget = usePopup();
  const disscussion = usePopup();
  const { daoid } = useParams();
  const { id, is_private } = useTypedSelector(selectDaoViewActive);
  const activeDaoName = useTypedSelector(selectActiveDaoName);
  const [daoName, setDaoName] = useState('Dao');
  const dispatch = useTypedDispatch();
  const [daoData] = useLazyGetDaoByDaoIdQuery();
  const [loaded, setLoaded] = useState(false);
  const onTogglePrivate = () => {
    dispatch(togglePrivateView(id));
  };
  const share = usePopup();
  useEffect(() => {
    const fn = async () => {
      try {
        const data = await daoData(daoid!).unwrap();
        console.log(data);
        setDaoName(data.data!.dao.name);
      } catch (e) {
        console.error(e);
      }
    };
    fn();
  }, [daoid]);

  const access =
    useTypedSelector(selectAccessList)?.[daoid!] === AccessEnums.AccessType.MANAGE_DAO;

  const [createInvite] = useCreateInviteMutation();
  const [inviteCode, setInviteCode] = useState<string>('');

  useEffect(() => {
    access &&
      createInvite({
        dao_id: daoid!,
        created_by: getMemberId(),
      })
        .unwrap()
        .then((res) => {
          setInviteCode(res.data?.dao_invite || '');
        })
        .catch((err) => {
          console.error(err);
        });
  }, [daoid]);

  return (
    <RouteHeader className="page-dao__header" title={`${daoName} Activity Dashboard`}>
      {/* <div className="page-dao__header-center">
        <DaoView />
        <div className="page-dao-view__switch" onClick={onTogglePrivate}>
          <p>Private</p>
          <Switch active={is_private} />
        </div>
      </div> */}
      <div className="page-dao__header-right">
        {/* <button className="page-dao-header-collaborate" onClick={disscussion.toggle}>
          <CollaborateIcon />
          <span>Request to Collaborate</span>
        </button> */}
        <button className="page-dao-header-collaborate" onClick={share.open}>
          {/* <PeopleIcon /> */}
          <span> Invite Members</span>
        </button>
        {/* <NavLink to={'/' + daoid + routes.payments} className="page-dao__header-payments">
          <WalletIcon />
        </NavLink> */}
        <div className="page-dao__widget">
          {access && (
            <>
              <Button
                id="addwidget-btn"
                className="page-dao__widget-btn"
                onClick={addWidget.toggle}
              >
                <PlusIcon />
                Add Widget
              </Button>
              <AddWidget
                active={addWidget.active}
                onClose={addWidget.toggle}
                className="page-dao__widget-popup"
              />
            </>
          )}
        </div>
      </div>
      <PopupBox active={disscussion.active} onClose={disscussion.toggle}>
        <CollaborateRequest />
      </PopupBox>
      <PopupBox active={share.active} onClose={share.toggle}>
        <SharePopUp onClose={share.close} code={inviteCode} />
      </PopupBox>
    </RouteHeader>
  );
};

export default DaoHead;
