import React, { useState } from 'react';
import { JobsCard, JobsHeader, JobsStat, JobsTabs } from 'components/@pages/new-jobs';
import { FilterIcon } from 'components/@pages/new-jobs/ui/icons';
import EyeIcon from 'ui/SVG/EyeIcon';
import SidebarIcons from 'ui/SVG/sidebar';
import css from './applicants.module.scss';

const Applicants: React.FC = () => {
    const [activeTab, setActiveTab] = useState('tasks');

    return (
        <div className={css.applicants}>
            <JobsHeader
                title="Applicants"
                currentLink="Applicants"
                controls={{
                    filter: true,
                }}
            />
            <div className="container">
                <div className={css.stats}>
                    <div className={css.stats_item}>
                        <JobsStat
                            icon={<SidebarIcons.JobsBoard className={css.stats_icon_yellow} />}
                            value="25"
                            title="Total Jobs"
                        />
                    </div>
                    <div className={css.stats_item}>
                        <JobsStat
                            icon={<EyeIcon className={css.stats_icon_orange} />}
                            value="25"
                            title="Total Views"
                        />
                    </div>
                    <div className={css.stats_item}>
                        <JobsStat icon={<FilterIcon />} value="25" title="CTR %" />
                    </div>
                </div>

                <div className={css.content}>
                    <JobsTabs
                        activeTab={activeTab}
                        tabs={[
                            { name: 'tasks', count: 46 },
                            { name: 'bounty', count: 35 },
                        ]}
                        onChange={(tab) => setActiveTab(tab.name)}
                    />

                    <ul className={css.content_list}>
                        {Array.from({ length: 5 }).map((_, id) => (
                            <li className={css.content_item} key={id}>
                                <JobsCard
                                    title='Customer Experience Designer'
                                    projectName='Project Name'
                                    daoName='DAO Name'
                                    reviewer
                                    applicants={{
                                        count: (id+1) * 37,
                                        href: `/jobs/applicants/${id + 1}/${activeTab.toLowerCase()}`
                                    }}
                                    winners={activeTab === 'bounty' ? 5 : undefined}
                                    payout={[
                                        {
                                            currency: 'ETH',
                                            value: 0.5,
                                            icon: '/img/tokens/ethereum-blue.png',
                                        },
                                        {
                                            currency: 'USDT',
                                            value: 1000,
                                            icon: '/img/tokens/usdt.png',
                                        },
                                    ]}
                                    tags={[
                                        'User Research',
                                        'Development',
                                        'UI Design',
                                        'UX Design',
                                        'Animation',
                                        'Motion',
                                        'Big Data',
                                        'Managment',
                                    ]}
                                    settings={{
                                        onArchive: () => {},
                                        onSave: () => {},
                                        onEdit: () => {},
                                        onRemove: () => {},
                                    }}
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Applicants;
