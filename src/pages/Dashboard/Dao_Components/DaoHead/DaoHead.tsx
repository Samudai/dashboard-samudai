import { NavLink, useParams } from 'react-router-dom';
import DaoView from '../DaoViewBtn/DaoViewBtn';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types/';
import routes from 'root/router/routes';
import { selectAccess, selectActiveDaoName } from 'store/features/common/slice';
import { selectDaoViewActive, togglePrivateView } from 'store/features/dao/slice';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AddWidget from 'components/@popups/AddWidget/AddWidget';
import CollaborateRequest from 'components/@popups/CollaborateRequest/CollaborateRequest';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import CollaborateIcon from 'ui/SVG/CollaborateIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import WalletIcon from 'ui/SVG/WalletIcon';
import Switch from 'ui/Switch/Switch';
import './DaoHead.scss';

const DaoHead: React.FC = () => {
  const addWidget = usePopup();
  const disscussion = usePopup();

  const { id, is_private } = useTypedSelector(selectDaoViewActive);
  const activeDaoName = useTypedSelector(selectActiveDaoName);
  const dispatch = useTypedDispatch();
  const { daoid } = useParams();

  const onTogglePrivate = () => {
    dispatch(togglePrivateView(id));
  };

  const access = useTypedSelector(selectAccess);

  return (
    <RouteHeader
      className="page-dao__header"
      title={`${activeDaoName} Activity Dashboard`}
    >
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
        <NavLink to={routes.payments + '/' + daoid} className="page-dao__header-payments">
          <WalletIcon />
        </NavLink>
        <div className="page-dao__widget">
          {access === AccessEnums.AccessType.MANAGE_DAO && (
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
    </RouteHeader>
  );
};

export default DaoHead;
