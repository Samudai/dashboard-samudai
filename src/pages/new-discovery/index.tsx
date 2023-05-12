import React, { useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import usePopup from 'hooks/usePopup';
import {
    DiscoveryCard,
    DiscoveryFilterModal,
    DiscoveryLoadState,
    getDiscoverySort,
    useDiscoveryFilter,
    useFetchDiscovery,
} from 'components/@pages/new-discovery';
import { DiscoverySort } from 'components/@pages/new-discovery/ui/discovery-sort';
import Filter from 'components/@popups/components/elements/Filter';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Magnifier from 'ui/SVG/Magnifier';
import SettingsIcon from 'ui/SVG/SettingsIcon';
import Head from 'ui/head';
import css from './discovery.module.scss';

const Discovery: React.FC = () => {
    const { role: roleParam, daoid } = useParams<{ role: string; daoid: string }>();
    const role = useMemo(() => roleParam?.toLowerCase() || '', [roleParam]);
    const { filter, setFilter } = useDiscoveryFilter();
    const { daoData, memberData, loading } = useFetchDiscovery(filter);

    const navigate = useNavigate();
    const filterModal = usePopup();

    useEffect(() => {
        if (role !== 'dao' && role !== 'contributor') {
            return navigate(`/${daoid}/discovery/dao`);
        }
    }, [role]);

    if(loading) {
        return (
            <DiscoveryLoadState 
                role={role} 
            />
        );
    }

    return (
        <div className={css.discovery}>
            <Head
                breadcrumbs={[
                    { name: 'Discovery' },
                    { name: role === 'dao' ? 'DAO' : 'Contributor' },
                ]}
            >
                <div className={css.head_row}>
                    <Head.Title
                        className={css.head_title}
                        title={`Discovery ${role === 'dao' ? 'DAO' : 'Contributor'}`}
                    />

                    <Input
                        placeholder="Search Job"
                        value={filter.search}
                        onChange={(ev) => setFilter({ search: ev.target.value })}
                        className={css.search}
                        icon={<Magnifier className={css.search_icon} />}
                    />

                    <Button 
                        className={css.filter_btn} 
                        onClick={filterModal.open}
                        color="orange"
                    >
                        <SettingsIcon />
                        <span>Filter</span>
                    </Button>

                    <div className={css.sort}>
                        <DiscoverySort
                            value={filter.sort}
                            onChange={(sort) => setFilter({ sort })}
                            onClear={() =>
                                setFilter({ sort: getDiscoverySort()['Team Members'][0] })
                            }
                        />
                    </div>
                </div>
            </Head>

            <div className={css.content}>
                <div className="container">
                    <ul className={css.list}>
                        {role === 'dao' && daoData.map((item, id) => (
                            <li className={css.list_item} key={item.dao_id}>
                                <DiscoveryCard 
                                    type="dao"
                                    name={item.name}
                                    href={`/${item.dao_id}/dashboard/1`}
                                    picture={item.profile_picture}
                                    // Mock and rest data
                                    status={
                                        [0, 3].includes(id) ? "Featured" 
                                            : [1, 4].includes(id) 
                                                ? 'Most Active'
                                                : 'Most Viewed'
                                    }
                                />
                            </li>
                        ))}

                        {role === 'contributor' && memberData.map((item, id) => (
                            <li className={css.list_item} key={item.member_id}>
                                <DiscoveryCard 
                                    type="contributor"
                                    name={item.name}
                                    href={`/${item.member_id}/profile`}
                                    picture={item.profile_picture}
                                    // Mock and rest data
                                    status={
                                        [0, 3].includes(id) ? "Featured" 
                                            : [1, 4].includes(id) 
                                                ? 'Most Active'
                                                : 'Most Viewed'
                                    }
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <Filter
                active={filterModal.active}
                onClose={filterModal.close}
                children={
                    <DiscoveryFilterModal 
                        dao_types={[
                            'Collector',
                            'Grants',
                            'Impact',
                            'Investment',
                            'Media',
                            'Product',
                            'Protocol',
                            'Service',
                            'Social/Community',
                        ]}
                        tags={[
                            'Most Active',
                            'Featured',
                            'Most Viewed',
                            'Analytics',
                            'Art',
                            'City',
                            'Culture',
                            'DAO Tool',
                            'DeFi',
                            'Developer',
                            'Education',
                        ]}
                        members={[ 
                            { label: 'less than 10', max: 10 }, 
                            { label: '10 - 50', min: 10, max: 50 }, 
                            { label: '50 - 100', min: 50, max: 100 }, 
                            { label: 'more than 100', min: 100 }, 
                        ]}
                        filter={filter}
                        onFilterChange={setFilter}
                        onClose={filterModal.close}
                    />
                }
            />
        </div>
    );
};

export default Discovery;
