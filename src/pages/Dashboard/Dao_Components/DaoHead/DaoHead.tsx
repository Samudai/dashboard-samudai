import { useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types/';
import routes from 'root/router/routes';
import { selectAccessList, selectActiveDaoName } from 'store/features/common/slice';
import { selectDaoViewActive, togglePrivateView } from 'store/features/dao/slice';
import { useLazyGetDaoByDaoIdQuery } from 'store/services/Dao/dao';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AddWidget from 'components/@popups/AddWidget/AddWidget';
import CollaborateRequest from 'components/@popups/CollaborateRequest/CollaborateRequest';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import SharePopUp from 'components/UserProfile/InviteMembersPopUp';
import Button from 'ui/@buttons/Button/Button';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import SettingsIcon from 'ui/SVG/SettingsV2Icon';
import Switch from 'ui/Switch/Switch';
import Head from 'ui/head';
import { getMemberId } from 'utils/utils';
import './DaoHead.scss';
import { useProgress } from 'hooks/use-progress';
import { PointAnimation } from 'ui/point-animation';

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
<<<<<<< HEAD
    const { daoProgress, memberType, manageDaoAccess, trialDashboard } = useProgress();
=======
    const { daoProgress, memberType, manageDaoAccess } = useProgress();
>>>>>>> develop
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
        useTypedSelector(selectAccessList)?.[daoid!]?.includes(AccessEnums.AccessType.MANAGE_DAO);

    return (
        <>
            <Head
                breadcrumbs={[
                    { name: 'Workspace' },
                    {
                        name: 'Dashboard',
                        href: `/${daoid}/dashboard/1`,
                        disabled: true,
                    },
                    { name: activeDaoName },
                ]}
                data-analytics-page="dao_dashboard"
            >
                <div className="page-dao__header" data-analytics-parent="dashboard_header">
                    <Head.Title title={`${daoName} Activity Dashboard`} />
                    {/* {access && (
                        <div className="page-dao__header-left">
                            <button className="page-dao__header-private">
                                <span>Private</span>
                                <Switch className="page-dao__header-private-switch" active={true} />
                            </button>
                        </div>
                    )} */}
                    <div className="page-dao__header-right">
                        { memberType === 'admin' && manageDaoAccess && daoProgress === 3 && (
                            <PointAnimation className="page-dao__header-point" />
                        )}
                        {access && (
                            <button
                                className="page-dao-header-collaborate"
                                onClick={share.open}
                                data-analytics-click="invite_button"
                            >
                                <PersonAddIcon />
                                <span>Invite</span>
                            </button>
                        )}
                        <div className="page-dao__widget">
                            {access && (
                                <>
                                    <Button
                                        id="addwidget-btn"
                                        className="page-dao__widget-btn"
                                        onClick={addWidget.toggle}
                                        data-analytics-click="customize_button"
                                    >
                                        <SettingsIcon />
                                        Customize
                                    </Button>
                                    <AddWidget
                                        active={addWidget.active}
                                        onClose={addWidget.toggle}
                                        className="page-dao__widget-popup"
                                    />
                                </>
                            )}
                        </div>
                        {memberType === 'admin' && manageDaoAccess && daoProgress === 2 && (
                            <PointAnimation className="page-dao__header-point" />
                        )}
                        <NavLink to={`/discovery/dao/${daoid}`} className="page-dao__go-to-profile">
                            <span data-analytics-click="go_to_profile_button">Go to Profile</span>
                            <ArrowLeftIcon />
                        </NavLink>
<<<<<<< HEAD
                        {memberType === 'admin' && manageDaoAccess && daoProgress === 1 && !trialDashboard && (
=======
                        {memberType === 'admin' && manageDaoAccess && daoProgress === 1 && (
>>>>>>> develop
                            <PointAnimation className="page-dao__header-point" />
                        )}
                    </div>
                </div>
            </Head>

            {/* <PopupBox active={disscussion.active} onClose={disscussion.toggle}>
                <CollaborateRequest />
            </PopupBox> */}
            <PopupBox active={share.active} onClose={share.toggle}>
                <SharePopUp onClose={share.close} />
            </PopupBox>
        </>
    );
};

export default DaoHead;
