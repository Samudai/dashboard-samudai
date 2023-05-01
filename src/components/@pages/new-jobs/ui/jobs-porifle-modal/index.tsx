import Popup from 'components/@popups/components/Popup/Popup';
import React, { useState } from 'react';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import TextArea from 'ui/@form/TextArea/TextArea';
import { Behance, Dribbble, LinkedIn, Website2 } from 'ui/SVG/socials';
import { ChatIcon } from '../icons';
import { JobsSkills } from '../jobs-skills';
import css from './jobs-profile-modal.module.scss';

interface JobsProfileModalProps {
    profileId: string;
    onClose: () => void;
}

export const JobsProfileModal: React.FC<JobsProfileModalProps> = ({ onClose, profileId }) => {
    const [message, setMessage] = useState('');

    return (
        <Popup className={css.profile}>
            <div className={css.head}>
                <h4 className={css.head_title}>CANDIDATE (0 SELECTED)</h4>
                <CloseButton onClick={onClose} />
            </div>

            <div className={css.user}>
                <div className={css.user_img}>
                    <img src="/img/icons/user-4.png" alt="user" className='img-cover' />
                </div>

                <div className={css.user_content}>
                    <h3 className={css.user_name}>Alex F</h3>
                    <p className={css.user_position}>Product Design Manager</p>
                </div>

                <button className={css.user_messageBtn}>
                    <ChatIcon />
                </button>
            </div>

            <div className={css.skills}>
                <JobsSkills 
                    values={[
                        'User Research',
                        'Development',
                        'UI Design',
                        'UX Design',
                        'Animation',
                        'Motion',
                        'Big Data',
                        'Managment'
                    ]}
                    onChange={() => {}}
                    readOnly
                />
            </div>

            <div className={css.portfolio}>
                <h4 className={css.profile_title}>Portfolio</h4>
                <div className={css.portfolio_list}>
                    <a href="/" className={css.portfolio_item}>
                        <Website2 />
                    </a>
                 
                    <a href="/" className={css.portfolio_item}>
                        <LinkedIn />
                    </a>
                
                    <a href="/" className={css.portfolio_item}>
                        <Behance />
                    </a>

                    
                    <a href="/" className={css.portfolio_item}>
                        <Dribbble />
                    </a>
                </div>
            </div>

            <div className={css.message}>
                <h4 className={css.profile_title}>Messsage from the Contributor</h4>
                <TextArea 
                    value={message}
                    onChange={ev => setMessage(ev.target.value)}
                    className={css.message_input}
                    placeholder="Message..."
                />
            </div>

            <div className={css.worked}>
                <h4 className={css.profile_title}>DAOs worked with</h4>

                <ul className={css.worked_list}>
                    <li className={css.worked_item}>
                        <div className={css.worked_image}>
                            <img src="/img/mk-dao.png" alt="dao" className="img-cover" />
                        </div>
                        <p className={css.worked_name}>Developer DAO</p>
                    </li>
                    <li className={css.worked_item}>
                        <div className={css.worked_image}>
                            <img src="/img/mk-dao.png" alt="dao" className="img-cover" />
                        </div>
                        <p className={css.worked_name}>Developer DAO</p>
                    </li>
                    <li className={css.worked_item}>
                        <div className={css.worked_image}>
                            <img src="/img/mk-dao.png" alt="dao" className="img-cover" />
                        </div>
                        <p className={css.worked_name}>Developer DAO</p>
                    </li>
                </ul>
            </div>

            <div className={css.controls}>
                <Button className={css.controls_rejectBtn} color="transparent">
                    <span>Reject</span>
                </Button>
                <Button className={css.controls_btn} color="green">
                    <span>Select</span>
                </Button>
            </div>
        </Popup>
    );
}