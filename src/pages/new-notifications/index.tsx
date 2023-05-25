import React, { useState } from 'react';
import { NotificationsItem, getNotificationsTabs } from 'components/@pages/notifications';
import Head from 'ui/head';
import Tabs from 'ui/tabs/tabs';
import css from './new-notifications.module.scss';
import Button from 'ui/@buttons/Button/Button';

const tabs = getNotificationsTabs();

const NewNotifications = () => {
    const [tab, setTab] = useState('Actionables');
    const isEmpty = false;

    return (
        <div className={css.root}>
            <Head
                classNameRoot={css.head}
                breadcrumbs={[{ name: 'Notifications' }, { name: 'Reviews' }]}
                children={
                    <Tabs
                        className={css.tabs}
                        activeTab={tab}
                        tabs={tabs}
                        onChange={(tab) => setTab(tab.name)}
                    />
                }
            />

            <div className={css.content}>
                <div className="container">
                    {isEmpty && (
                        <div className={css.empty}>
                            <img 
                                className={css.empty_img} 
                                src="/img/notif.svg" 
                                alt="notif" 
                            />

                            <p className={css.empty_text}>
                                You have no notifications.
                                Let’s create a project.
                            </p>

                            <Button 
                                className={css.empty_createBtn} 
                                color="orange-outlined"
                            >
                                <span>Create a Project</span>
                            </Button>
                        </div>
                    )}

                    {!isEmpty && (
                        <>
                            <div className={css.item}>
                                <NotificationsItem
                                    type="not-1"
                                    date="2023-05-23T18:23:26.201Z"
                                    rating='B'
                                    id='alenawilliams01'
                                    text='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...'
                                    user={{
                                        location: 'San Francisco, California',
                                        name: 'uname',
                                        profile_picture: '/img/icons/user-2.png'
                                    }}
                                    tags={['Task', 'Project']}
                                />
                            </div>

                            <div className={css.item}>
                                <NotificationsItem
                                    type="not-2"
                                    date="2023-05-23T18:23:26.201Z"
                                    user={{
                                        name: 'uname',
                                        profile_picture: '/img/icons/user-2.png'
                                    }}
                                    text='Incoming Connection Request'
                                    onCancel={() => {}}
                                    onConfirm={() => {}}
                                    tags={['Task', 'Project']}
                                />
                            </div>

                            <div className={css.item}>
                                <NotificationsItem
                                    type="not-3"
                                    date="2023-05-23T18:23:26.201Z"
                                    title="Meeting with customer"
                                    category='Task'
                                    members={[
                                        { name: '1', profile_picture: '/img/icons/user-1.png' },
                                        { name: '2', profile_picture: '/img/icons/user-2.png' },
                                        { name: '3', profile_picture: '/img/icons/user-3.png' },
                                    ]}
                                    oldStatus="Design"
                                    status='In - Review'
                                    projectName='Sleep app'
                                    onView={() => {}}
                                    tags={['Task', 'Project']}
                                />
                            </div>

                            <div className={css.item}>
                                <NotificationsItem
                                    type="not-2"
                                    date="2023-05-23T18:23:26.201Z"
                                    user={{
                                        name: 'uname',
                                        profile_picture: '/img/icons/user-2.png'
                                    }}
                                    text='Viewed your profile'
                                    onCancel={() => {}}
                                    tags={['Task', 'Project']}
                                />
                            </div>

                            <div className={css.item}>
                                <NotificationsItem
                                    type="not-6"
                                    date="2023-05-23T18:23:26.201Z"
                                    location='Zoom meeting'
                                    startDate='2023-05-26T18:23:26.201Z'
                                    title='Google job interview'
                                    onView={() => {}}
                                    tags={['Task', 'Project']}
                                />
                            </div>

                            <div className={css.item}>
                                <NotificationsItem
                                    type="not-7"
                                    date="2023-05-23T18:23:26.201Z"
                                    title='Google job interview'
                                    status='Active'
                                    votesAgain={55}
                                    votesFor={75}
                                    tags={['Task', 'Project']}
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NewNotifications;
