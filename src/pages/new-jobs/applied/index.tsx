import { JobsCard, JobsHeader, JobsTabs } from 'components/@pages/new-jobs';
import React, { useState } from 'react';
import css from './applied.module.scss';

const mock = Array.from({ length: 5 }).map((_, id) => ({  
    id: id + 1,
    type: id % 2 === 0 ? 'bounty' : 'task',
    applyStatus: id % 2 === 0 ? 'applied' : id % 3 === 0 ? 'rejected' : 'accepted',
    isClosed: id % 3 === 0,
}));

const Applied: React.FC = () => {
    const [activeTab, setActiveTab] = useState('tasks');

    return (
        <div className={css.applied}>
            <JobsHeader 
                title='Applied Jobs'
                currentLink="Applied Jobs"
                controls={{
                    filter: true
                }}
            />
            <div className="container">
                <div className={css.content}>
                    <JobsTabs 
                        activeTab={activeTab}
                        tabs={[
                            { name: 'tasks', count: 40 },
                            { name: 'bounty', count: 46 },
                            { name: 'saved', count: 24 },
                        ]}
                        onChange={tab => setActiveTab(tab.name)}
                    />
                </div>
                <ul className={css.list}>
                    {mock.map(item => (
                        <li 
                            className={css.list_item}
                            key={item.id}
                        >
                            {['tasks', 'bounty'].includes(activeTab) && (
                                <JobsCard 
                                    title='Customer Experience Designer'
                                    projectName='Project Name'
                                    daoName='DAO Name'
                                    className={css.list_item_titleRed}
                                    reviewer
                                    winners={activeTab === 'bounty' ? 2 : 0}
                                    payout={[
                                        {
                                        currency: "ETH",
                                        value: 0.5,
                                        icon: '/img/tokens/ethereum-blue.png'  
                                        },
                                        { 
                                            currency: 'USDT', 
                                            value: 1000,
                                            icon: '/img/tokens/usdt.png' 
                                        }
                                    ]}     
                                    applyStatus={item.applyStatus}
                                />

                            )}
                            {activeTab === 'saved' && (
                                <JobsCard 
                                    title='Customer Experience Designer'
                                    projectName='Project Name'
                                    daoName='DAO Name'
                                    reviewer
                                    type={item.type}
                                    payout={[
                                        {
                                            currency: "ETH",
                                            value: 0.5,
                                            icon: '/img/tokens/ethereum-blue.png'  
                                        },
                                        { 
                                            currency: 'USDT', 
                                            value: 1000,
                                            icon: '/img/tokens/usdt.png' 
                                        }
                                    ]}                            
                                    winners={item.type === 'bounty' ? 4 : undefined}
                                    closed={item.isClosed}
                                    tags={[
                                        "UI Design",
                                        "UX Design",
                                        "User Research",
                                        "Managment",
                                        "Animation",
                                    ]}
                                    onApply={() => {}}
                                    settings={{
                                        onRemove: () => {}
                                    }}
                                />
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Applied;