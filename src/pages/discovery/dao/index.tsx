import React from 'react';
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

const Dao = () => {
    const { daoData, isMember } = useFetchDao();
    return (
        <div className={css.dao} data-analytics-page="discovery_dao">
            <Head
                breadcrumbs={[
                    { name: 'Discovery' },
                    { name: 'DAO' },
                    { name: daoData?.name || '' },
                ]}
                dataParentId="header"
            >
                <div className={css.head_row}>
                    <Head.Title title={daoData?.name || ''} />
                    <div className={css.head_controls}>
                        <Button className={css.collaborateBtn} color="green-outlined">
                            <Sprite url="/img/sprite.svg#collaborate" />
                            <span>Collaborate</span>
                        </Button>

                        {isMember ? (
                            <Button
                                className={css.joinBtn}
                                color="orange-outlined"
                                style={{ cursor: 'default' }}
                            >
                                <span>Joined</span>
                            </Button>
                        ) : (
                            <Button className={css.joinBtn} color="green">
                                <span>Join DAO</span>
                            </Button>
                        )}

                        {/* <button className={css.editBtn}>
                            <Sprite url="/img/sprite.svg#pen" />
                        </button> */}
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
