import { ConnectionsItem } from 'components/@pages/connections';
import { Skeleton } from 'components/new-skeleton';
import Sprite from 'components/sprite'
import { useLoading } from 'hooks/use-loading';
import { useState } from 'react';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Head from 'ui/head';
import css from './connections.module.scss';

const Connections = () => {
    const loading = useLoading(3000);
    const [searchValue, setSearchValue] = useState('');
    const [tab, setTab] = useState<'main' | 'pending'>('main');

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
                                <span>Pending Requests (205)</span>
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
                    {!loading && [1,2,3,4,5,6,7,8,9,10,11,12].map((item) => (
                        <li 
                            className={css.list_item} 
                            key={item}
                        >
                            <ConnectionsItem 
                                text={tab === 'pending' 
                                    ? `
                                        Everything in web3 is a social interaction, I am 
                                        here to leverage it. Love what’s you’re doing at 
                                        Samudai and I’d want to learn more on it. Can’t wait
                                        to get on a call.
                                    `
                                    : undefined}
                                status={item === 1 ? 'featured' : undefined}
                                pending={tab === 'pending'}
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