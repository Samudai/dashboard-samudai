import React, { useState } from 'react';
import clsx from 'clsx';
import { HatAvatar, HatTitle } from 'components/chat/elements/Components';
import Content from 'components/chat/elements/Content';
import Hat from 'components/chat/elements/Hat';
import Sidebar from 'components/chat/elements/Sidebar';
import Workspace from 'components/chat/elements/Workspace';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import styles from '../styles/Collaboration.module.scss';

const data = [
    {
        id: '1',
        link: 'alenawilliams01',
        name: 'Alena Williams',
        verified: true,
        img: '/img/icons/user-1.png',
        time: Date.now() - 1000 * 600,
        messages: 99,
    },
    {
        id: '2',
        link: 'alenawilliams02',
        name: 'Alena Williams',
        verified: true,
        img: '/img/icons/user-2.png',
        time: Date.now() - 1000 * 750,
        messages: 129,
    },
    {
        id: '3',
        link: 'alenawilliams03',
        name: 'Alena Williams',
        verified: true,
        img: '/img/icons/user-1.png',
        time: Date.now() - 1000 * 100,
        messages: 12,
    },
];

interface CollaborationProps {}

const Collaboration: React.FC<CollaborationProps> = () => {
    const [activeChat, setActiveChat] = useState<string | null>(null);
    const [search, setSearch] = useState<string>('');
    const [isAccept, setAccept] = useState<boolean | null>(null);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
    };

    return (
        <div className={clsx(styles.chat, activeChat !== null && styles.chat_active)} data-analytics-page="messages_collaboration">
            <Sidebar
                title="Requests"
                className={styles.sidebar}
                classNameHead={styles.sidebarHead}
                searchProps={{
                    placeholder: 'Search Requests',
                    value: search,
                    onChange: handleSearchChange,
                }}
                controls={
                    <Button color="green" className={styles.createNewBtn}>
                        <PlusIcon />
                        <span>Create New</span>
                    </Button>
                }
            >
                {data
                    .sort((i1, i2) => i2.time - i1.time)
                    .map((item) => (
                        <Sidebar.Item
                            hideMessage
                            type="person"
                            key={item.id}
                            data={item}
                            onClick={setActiveChat.bind(null, item.id)}
                        />
                    ))}
            </Sidebar>
            <Content className={styles.main}>
                <Hat className={styles.hat}>
                    <div className={styles.hatLeft}>
                        <HatAvatar img="/img/icons/user-2.png" />
                        <HatTitle
                            text="Collaboration request from Williams"
                            className={styles.hatTitle}
                        />
                    </div>
                </Hat>
                <Workspace className={styles.workspace}>
                    <div className={styles.content}>
                        <div className={styles.header}>
                            <img
                                className={styles.headerImg}
                                src="/img/icons/handshake.png"
                                alt="handshake"
                            />
                            <h3 className={styles.headerTitle}>Request to Collaborate</h3>
                        </div>
                        {isAccept === null && (
                            <React.Fragment>
                                <ul className={styles.condition}>
                                    <li className={styles.conditionItem}>
                                        <p className={styles.conditionItemText}>
                                            I live in any area that drives experience
                                        </p>
                                    </li>

                                    <li className={styles.conditionItem}>
                                        <h5 className={styles.conditionItemTitle}>
                                            Guild you wish to collaborate with?
                                        </h5>
                                        <p className={styles.conditionItemText}>
                                            I live in any area that drives experience — whether it’s
                                            initial exploration, critically refining user flows and
                                            functionality, or polishing the visuals. I help
                                            businesses develop their product and iterate quickly to
                                            deliver meaningful, successful results.
                                        </p>
                                    </li>

                                    <li className={styles.conditionItem}>
                                        <h5 className={styles.conditionItemTitle}>Requirements</h5>
                                        <p className={styles.conditionItemText}>
                                            1. I live in any area that drives experience
                                        </p>
                                        <p className={styles.conditionItemText}>
                                            2. I live in any area that drives experience
                                        </p>
                                    </li>

                                    <li className={styles.conditionItem}>
                                        <h5 className={styles.conditionItemTitle}>
                                            How would this benefit us?
                                        </h5>
                                        <p className={styles.conditionItemText}>
                                            I live in any area that drives experience
                                        </p>
                                    </li>

                                    <li className={styles.conditionItem}>
                                        <h5 className={styles.conditionItemTitle}>
                                            Guild you wish to collaborate with?
                                        </h5>
                                        <p className={styles.conditionItemText}>
                                            I live in any area that drives experience — whether it’s
                                            initial exploration, critically refining user flows and
                                            functionality, or polishing the visuals. I help
                                            businesses develop their product and iterate quickly to
                                            deliver meaningful, successful results.
                                        </p>
                                    </li>
                                </ul>
                                <div className={styles.control}>
                                    <Button
                                        className={clsx(styles.controlBtn, styles.controlBtnReject)}
                                        onClick={() => setAccept(false)}
                                    >
                                        <span>Reject</span>
                                    </Button>
                                    <Button
                                        color="green"
                                        className={clsx(styles.controlBtn, styles.controlBtnAccept)}
                                        onClick={() => setAccept(true)}
                                    >
                                        <span>Accept</span>
                                    </Button>
                                </div>
                            </React.Fragment>
                        )}
                        {isAccept !== null && (
                            <p
                                className={clsx(
                                    styles.conditionItemText,
                                    styles.conditionItemTextReject
                                )}
                            >
                                Сollaboration request has been rejected.
                            </p>
                        )}
                    </div>
                </Workspace>
            </Content>
        </div>
    );
};

export default Collaboration;
