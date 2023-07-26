import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectAccess, selectAccessList, selectActiveDao, selectDaoProgress } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import {
    DaoCollaborations,
    DaoInformation,
    DaoJobs,
    DaoReviews,
} from 'components/@pages/discovery-dao';
import useFetchDao from 'components/@pages/new-discovery/lib/hooks/use-fetch-dao';
import Sprite from 'components/sprite';
import Button from 'ui/@buttons/Button/Button';
import Head from 'ui/head';
import css from './dao.module.scss';
import { PointAnimation } from 'ui/point-animation';
import { useProgress } from 'hooks/use-progress';
import { toast } from 'utils/toast';
<<<<<<< HEAD
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import CollaborateRequest from 'components/@popups/CollaborateRequest/CollaborateRequest';
=======
>>>>>>> develop


const Dao = () => {
    const { daoData, isMember } = useFetchDao();
    const navigate = useNavigate();
    const currDao = useTypedSelector(selectActiveDao);
    const currAccess = useTypedSelector(selectAccess);
    const daoProgressStatus = useTypedSelector(selectDaoProgress);
    const access =
        useTypedSelector(selectAccessList)[daoData?.dao_id!]?.includes(AccessEnums.AccessType.MANAGE_DAO);

    const requestCollaborateModal = usePopup();

    const { daoProgress, memberType, trialDashboard } = useProgress();

    return (
        <div className={css.dao} data-analytics-page="discovery_dao">
            <Head
                breadcrumbs={[
                    { name: 'Discovery' },
                    { name: 'DAO', href: '/discovery/dao' },
                    { name: daoData?.name || '' },
                ]}
                dataParentId="header"
            >
                <div className={css.head_row}>
                    <Head.Title title={daoData?.name || ''} />
                    <div className={css.head_controls}>
<<<<<<< HEAD
                        {currDao !== daoData?.dao_id && currAccess && daoData?.open_to_collaboration && (
                            <div
                                style={{ marginRight: '24px' }}
                                onClick={!daoProgressStatus.collaboration_pass_claim ? () => {
                                    return toast('Attention', 3000, 'Collect collaboration pass to unlock Collaborate', '')();
                                } : undefined}
                            >
                                <Button
                                    className={css.collaborateBtn}
                                    color="green-outlined"
                                    onClick={requestCollaborateModal.open}
                                    disabled={!daoProgressStatus.collaboration_pass_claim}
                                >
                                    <Sprite url="/img/sprite.svg#collaborate" />
                                    <span>Collaborate</span>
                                </Button>
                            </div>
                        )}
=======
                        <div
                            style={{ marginRight: '24px' }}
                            onClick={() => {
                                return toast('Attention', 3000, 'Collect collaboration pass to unlock collaborate', '')();
                            }}
                        >
                            <Button className={css.collaborateBtn} color="green-outlined" disabled>
                                <Sprite url="/img/sprite.svg#collaborate" />
                                <span>Collaborate</span>
                            </Button>
                        </div>
>>>>>>> develop

                        {isMember ? (
                            <Button
                                className={css.joinBtn}
                                color="orange-outlined"
                                style={{ cursor: 'default' }}
                            >
                                <span>Joined</span>
                            </Button>
                        ) : (
                            <div
                                onClick={() => {
                                    if (!daoData?.join_dao_link) {
                                        return toast('Attention', 3000, 'DAO is currently not looking for new participants', '')();
                                    }
                                }}
                            >
                                <Button
                                    className={css.joinBtn}
                                    color="green"
                                    onClick={() =>
                                        daoData?.join_dao_link ? navigate(daoData?.join_dao_link) : {}
                                    }
                                    disabled={!daoData?.join_dao_link}
                                    data-analytics-click="join_dao_from_discovery_btn"
                                >
                                    <span>Join DAO</span>
                                </Button>
                            </div>
                        )}

                        {access && (
                            <button
                                className={css.editBtn}
                                onClick={() => navigate(`/${daoData?.dao_id}/settings/dao/profile`)}
                                data-analytics-click="navigate_to_dao_profile_from_discovery_btn"
                            >
                                <Sprite url="/img/sprite.svg#edit-pen" />
                            </button>
                        )}

                        {access && currDao === daoData?.dao_id && memberType === 'admin' && daoProgress === 1 && !trialDashboard && (
                            <PointAnimation className={css.point} />
                        )}
                    </div>
                </div>
            </Head>
            <div className="container">
                <div className={css.content}>
                    <div className={css.content_info}>
                        <DaoInformation />
                    </div>

                    <div className={css.content_widgets}>
                        <div className={css.content_item}>
                            <DaoJobs />
                        </div>

                        <div className={css.content_item}>
                            <DaoReviews />
                        </div>

                        <div className={css.content_item}>
                            <DaoCollaborations />
                        </div>
                    </div>
                </div>
            </div>
            <PopupBox
                active={requestCollaborateModal.active}
                onClose={requestCollaborateModal.close}
            >
                <CollaborateRequest
                    fromDaoId={currDao}
                    toDaoId={daoData?.dao_id!}
                    onClose={requestCollaborateModal.close}
                />
            </PopupBox>
        </div>
    );
};

export default Dao;
