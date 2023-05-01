import React, { useState } from 'react';
import dayjs from 'dayjs';
import Popup from 'components/@popups/components/Popup/Popup';
import BackButton from 'components/@signup/elements/BackButton/BackButton';
import { IBountyPayout } from 'components/payout/types';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import TextArea from 'ui/@form/TextArea/TextArea';
import { LinkIcon } from '../icons';
import css from './jobs-submission-modal.module.scss';
import Checkbox from 'ui/@form/Checkbox/Checkbox';

interface JobsSubmissionModalProps {
    onClose: () => void;
}

export const JobsSubmissionModal: React.FC<JobsSubmissionModalProps> = ({ onClose }) => {
    const [tab, setTab] = useState<'rejection' | 'award' | 'main'>('main');
    const [description, setDescription] = useState('');

    return (
        <Popup className={css.submission}>
            <div className={css.head}>
                {tab === 'main' && <h3 className={css.head_title}>SUBMISSION</h3>}
                {tab !== 'main' && (
                    <BackButton
                        onClick={setTab.bind(null, 'main')}
                        className={css.head_backBtn}
                        title="Back to Submission"
                    />
                )}
                <CloseButton onClick={onClose} />
            </div>

            <h3 className={css.title}>Customer Experience Designer</h3>

            <p className={css.lastupdated}>
                <span>Posted</span>{' '}
                <strong>{dayjs('2023-05-01T00:23:53.177Z').format('MMM DD, YYYY')}</strong>
            </p>

            {tab === 'main' && (
                <>
                    <div className={css.submission_item}>
                        <div className={css.submission_row}>
                            <div className={css.submission_col}>
                                <h4 className={css.submission_subtitle}>Attempted By</h4>
                                <div className={css.profile}>
                                    <div className={css.profile_image}>
                                        <img
                                            src="/img/icons/user-4.png"
                                            alt="user"
                                            className="img-cover"
                                        />
                                    </div>
                                    <p className={css.profile_name}>rachitxdesign.eth</p>
                                </div>
                            </div>
                            <div className={css.submission_col}>
                                <h4 className={css.submission_subtitle}>DAO</h4>
                                <div className={css.profile}>
                                    <div className={css.profile_image}>
                                        <img
                                            src="/img/erudite-dao.png"
                                            alt="user"
                                            className="img-cover"
                                        />
                                    </div>
                                    <p className={css.profile_name}>Erudite DAO</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={css.submission_item}>
                        <h4 className={css.submission_subtitle}>Link to the Project</h4>
                        <a className={css.link} href="/" target="_blank">
                            <span>https://rachitxdesign.eth</span>
                            <LinkIcon />
                        </a>
                    </div>
                </>
            )}

            {tab !== 'award' && (
                <div className={css.submission_item}>
                    <h4 className={css.submission_subtitle}>Description</h4>
                    <p className={css.description}>
                        Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
                        Velit officia consequat duis enim velit mollit. Exercitation veniam
                        consequat sunt nostrud amet.
                    </p>
                </div>
            )}

            {tab === 'rejection' && (
                <div className={css.submission_item}>
                    <h4 className={css.submission_subtitle}>Reason for Rejection</h4>
                    <TextArea
                        value={description}
                        onChange={(ev) => setDescription(ev.target.value)}
                        className={css.textarea}
                        placeholder="Enter your text"
                    />
                </div>
            )}

            {tab === 'award' && (
                <div className={css.submission_item}>
                    <h4 className={css.submission_subtitle}>Award Position</h4>
                    <ul className={css.position}>
                        <li className={css.position_item}>
                            <span>First Position</span>
                            <span>USDT 1000</span>
                            <Checkbox className={css.position_checkbox} active={false} />
                        </li>
                        <li className={css.position_item}>
                            <span>Second Position</span>
                            <span>USDT 800</span>
                            <Checkbox className={css.position_checkbox} active={false} />
                        </li>
                        <li className={css.position_item}>
                            <span>Third Position</span>
                            <span>USDT 500</span>
                            <Checkbox className={css.position_checkbox} active={false} />
                        </li>
                    </ul>
                </div>
            )}

            <div className={css.controls}>
                {tab === 'main' && (
                    <>
                        <Button
                            className={css.controls_rejectBtn}
                            onClick={setTab.bind(null, 'rejection')}
                            color="transparent"
                        >
                            <span>Reject</span>
                        </Button>
                        <Button
                            className={css.controls_btn}
                            onClick={setTab.bind(null, 'award')}
                            color="green"
                        >
                            <span>Award</span>
                        </Button>
                    </>
                )}

                {tab === 'award' && (
                    <Button className={css.controls_btn} color="green">
                        <span>Confirm Award</span>
                    </Button>
                )}

                {tab === 'rejection' && (
                    <Button className={css.controls_btn} color="green">
                        <span>Confirm Rejection</span>
                    </Button>
                )}
            </div>
        </Popup>
    );
};
