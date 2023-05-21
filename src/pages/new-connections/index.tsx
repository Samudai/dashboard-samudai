import { ConnectionsItem } from 'components/@pages/connections';
import { Skeleton } from 'components/new-skeleton';
import Sprite from 'components/sprite'
import { useLoading } from 'hooks/use-loading';
import { useEffect, useState } from 'react';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Head from 'ui/head';
import css from './connections.module.scss';
import { useFetchProfileDaos } from 'components/@pages/new-profile';
import { MemberResponse } from '@samudai_xyz/gateway-consumer-types/dist/types';

const Connections = () => {
    const [searchValue, setSearchValue] = useState('');
    const [tab, setTab] = useState<'main' | 'pending'>('main');

    const { loading, connections, memberRequests } = useFetchProfileDaos();

    const [requests, setRequests] = useState<MemberResponse[]>([]);

    useEffect(() => {
        setRequests(memberRequests);
    }, [memberRequests])

    return (
        <div className={css.con}>
            <Head 
                breadcrumbs={
                    tab === 'pending' 
                        ? [
                            { name: 'Profile' },
                            { name: 'Connections' },
                            { name: 'Pending Requests' },
                        ]
                        : [
                            { name: 'Profile' },
                            { name: 'Connections' },
                        ]
                }
                breadcrumbsComp={
                    <div className={css.controls}>
                        <button className={css.inviteBtn}>
                            <Sprite url="/img/sprite.svg#profile-add" />
                            <span>Invite</span>
                        </button>

                        <Button 
                            className={css.customizeBtn} 
                            color="orange"
                        >
                            <Sprite url="/img/sprite.svg#settings" />
                            <span>Customize</span>
                        </Button>
                    </div>
                }
            />

            <div className="container">
                <div className={css.head}>
                    <div className={css.head_row}>
                        <Head.Title title="Connections" />

                        {tab !== 'pending' && (
                            <button 
                                className={css.head_pendingBtn}
                                onClick={() => setTab('pending')}
                            >
                                <span>Pending Requests ({memberRequests?.length})</span>
                            </button>
                        )}

                        <Input 
                            className={css.search}
                            value={searchValue}
                            onChange={ev => setSearchValue(ev.target.value)}
                            icon={
                                <Sprite 
                                    className={css.search_icon}
                                    url="/img/sprite.svg#magnifier"
                                />
                            }
                            placeholder="Search Network"
                        />

                        <Button className={css.filterBtn} color="orange">
                            <Sprite url="/img/sprite.svg#filter" />
                            <span>Filter</span>
                        </Button>
                    </div>
                    {/* <div className={css.head_row}></div> */}
                </div>

                <ul className={css.list}>
                    {!loading && tab === 'main' && connections.map((item) => (
                        <li 
                            className={css.list_item} 
                            key={item.member_id}
                        >
                            <ConnectionsItem 
                                data={item}
                            />
                        </li>
                    ))}

                    {!loading && tab === 'pending' && requests.map((item) => (
                        <li 
                            className={css.list_item} 
                            key={item.member_id}
                        >
                            <ConnectionsItem
                                data={item}
                                setData={setRequests}
                                pending
                            />
                        </li>
                    ))}

                    {loading && [1,2,3,4,5,6].map((index) => (
                        <li 
                            className={css.list_item}
                            key={index}
                        >
                            <Skeleton 
                                styles={{
                                    height: 360
                                }}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Connections;