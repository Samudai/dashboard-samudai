import React from 'react';
import {
    DaoCollaborations,
    DaoInformation,
    DaoJobs,
    DaoProgressbar,
    DaoReviews,
} from 'components/@pages/discovery-dao';
import Sprite from 'components/sprite';
import Button from 'ui/@buttons/Button/Button';
import Head from 'ui/head';
import css from './dao.module.scss';
import { DaoCollaborations, DaoInformation, DaoJobs, DaoReviews } from 'components/@pages/discovery-dao';
import useFetchDao from 'components/@pages/new-discovery/lib/hooks/use-fetch-dao';
import Settings from 'ui/SVG/Settings';
import { useNavigate } from 'react-router-dom';
import { useTypedSelector } from 'hooks/useStore';
import { selectAccessList } from 'store/features/common/slice';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';

const Dao = () => {
    const { daoData, isMember } = useFetchDao();
    const navigate = useNavigate();
    const access = useTypedSelector(selectAccessList)[daoData?.dao_id!] === AccessEnums.AccessType.MANAGE_DAO;

    return (
        <div className={css.dao}>
            <Head 
                breadcrumbs={[
                    { name: "Discovery" },
                    { name: "DAO" },
                    { name: daoData?.name || '' },
                ]}
            >
                <div className={css.head_row}>
                    <Head.Title title={daoData?.name || ''} />
                    <div className={css.head_controls}>
                        <Button className={css.collaborateBtn} color="green-outlined">
                            <Sprite url="/img/sprite.svg#collaborate" />
                            <span>Collaborate</span>
                        </Button>

                        {isMember ? (
                            <Button className={css.joinBtn} color="orange-outlined" style={{ cursor: 'default' }}>
                                <span>Joined</span>
                            </Button>
                        ) : (
                            <Button className={css.joinBtn} color="green">
                                <span>Join DAO</span>
                            </Button>
                        )}

                        {access && (
                            <button className={css.editBtn} onClick={() => navigate(`/${daoData?.dao_id}/settings/dao/profile`)}>
                                <Sprite url="/img/sprite.svg#edit" />
                            </button>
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
