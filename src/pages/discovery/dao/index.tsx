import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectAccessList, selectActiveDao } from 'store/features/common/slice';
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


const Dao = () => {
    const { daoData, isMember } = useFetchDao();
    const navigate = useNavigate();
    const currDao = useTypedSelector(selectActiveDao);
    const access =
        useTypedSelector(selectAccessList)[daoData?.dao_id!]?.includes(AccessEnums.AccessType.MANAGE_DAO);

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
                        {/* <div
                            style={{ marginRight: '24px' }}
                            onClick={() => {
                                return toast('Attention', 3000, 'Collect collaboration pass to unlock collaborate', '')();
                            }}
                        >
                            <Button className={css.collaborateBtn} color="green-outlined" disabled>
                                <Sprite url="/img/sprite.svg#collaborate" />
                                <span>Collaborate</span>
                            </Button>
                        </div> */}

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
        </div>
    );
};

export default Dao;
