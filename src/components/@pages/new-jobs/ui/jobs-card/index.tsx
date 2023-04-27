import React from 'react';
import { JobsCardPayout } from '../jobs-card-payout';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import { EditIcon, FolderIcon, SaveIcon, TrashIcon } from '../icons';
import css from './jobs-card.module.scss';
import clsx from 'clsx';
import { NavLink } from 'react-router-dom';
import { JobsTags } from '../jobs-tags';
import TrashIcon2 from 'ui/SVG/TrashIcon';

interface JobsCardProps {
    closed?: boolean;
    applied?: boolean;
    tags?: string[];
    type?: string;
    applyStatus?: string;
    applicants?: {
        count: number | string;
        href: string;
    };
    payout?: {
        icon: string;
        currency: string;
        value: number;
    }[];
    controls?: {
        type?: boolean;
        payout?: boolean;
        winners?: boolean;
        applicants?: boolean;
        settings?: boolean;
        apply?: boolean;
        applyStatus?: boolean;
        removeBtn?: boolean;
    };
}

export const JobsCard: React.FC<JobsCardProps> = ({ 
    closed,
    type,
    controls = {}, 
    tags = [], 
    payout = [],
    applicants,
    applyStatus
}) => {
    return (
        <div className={css.card}>
            <div className={css.card_main}>
                {controls.type && <h4 className={css.card_type}>{type}</h4>}
                <h3 className={css.card_title}>Customer Experience Designer</h3>
                <p className={css.card_nameAndDao}>
                    <span>Project Name</span>
                    <span>DAO Name</span>
                </p>
                {tags.length > 0 && (
                    <JobsTags 
                        className={css.tags}
                        tags={tags}
                    />
                )}
            </div>

            <ul className={clsx(
                css.info,
                !controls.apply && !controls.applicants && css.infoExpand,
                (!controls.payout || !controls.winners) && css.infoShrink
            )}>
                <li className={css.info_item}>
                    <div className={css.info_image}>
                        <img src="/img/icons/user-1.png" alt="user" className="img-cover" />
                    </div>
                    <p className={css.info_label}>Reviewer</p>
                </li>
                {controls.winners && (
                    <li className={css.info_item}>
                        <div className={css.info_text}>5</div>
                        <p className={css.info_label}>Winners</p>
                    </li>
                )}
                {controls.payout && (
                    <li className={css.info_item}>
                        <JobsCardPayout data={payout} disabled={payout.length <= 1}>
                            <div className={css.info_tokens}>
                                {payout.map((item) => (
                                    <img
                                        src={item.icon}
                                        className={css.info_tokens_img}
                                        alt={item.currency}
                                        key={item.currency}
                                    />
                                ))}
                                {payout.length === 1 && (
                                    <span className={css.info_tokens_val}>{payout[0].value}</span>
                                )}
                            </div>
                            <p className={css.info_label}>Payout</p>
                        </JobsCardPayout>
                    </li>
                )}
            </ul>

            {controls.apply && !closed && (
                <button className={css.big_button}>
                   <span>Apply</span>
                </button>
            )}

            {controls.applicants && (
                <NavLink to={applicants?.href || '/jobs'} className={css.big_button}>
                   <span>Applicants ({applicants?.count || 0})</span>
                </NavLink>
            )}

            {closed && (
                <div className={css.closed_label}>
                    <span>Job Closed</span>
                </div>
            )}

            {controls.settings && (
                <SettingsDropdown className={css.settings}>
                    <SettingsDropdown.Item className={css.settings_option}>
                        <EditIcon />
                        <span>Edit</span>
                    </SettingsDropdown.Item>
                    <SettingsDropdown.Item className={css.settings_option}>
                        <FolderIcon />
                        <span>Archive</span>
                    </SettingsDropdown.Item>
                    <SettingsDropdown.Item className={css.settings_option}>
                        <SaveIcon />
                        <span>Save</span>
                    </SettingsDropdown.Item>
                    <SettingsDropdown.Item className={css.settings_option}>
                        <TrashIcon />
                        <span>Delete</span>
                    </SettingsDropdown.Item>
                </SettingsDropdown>
            )}

            {controls.applyStatus && applyStatus !== undefined && (
                <div 
                    className={css.apply_status} 
                    data-status={applyStatus.toLowerCase()}
                >
                    <span>{applyStatus}</span>
                </div>
            )}

            {controls.removeBtn && (
                <button className={css.remove_btn}>
                    <TrashIcon2 />
                </button>
            )}
        </div>
    );
};
