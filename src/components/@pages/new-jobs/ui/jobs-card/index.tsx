import React from 'react';
import { NavLink } from 'react-router-dom';
import { JobsCardPayout } from '../jobs-card-payout';
import { JobsTags } from '../jobs-tags';
import clsx from 'clsx';
import TrashIcon2 from 'ui/SVG/TrashIcon';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import { ArchiveIcon, EditIcon, FolderIcon, SaveIcon, TrashIcon } from '../icons';
import css from './jobs-card.module.scss';

interface JobsCardProps {
    className?: string;
    title: string;
    projectName?: string;
    daoName?: string;
    reviewer: boolean; // temp
    winners?: number;
    payout?: {
        icon: string; // temp
        currency: string;
        value: number;
    }[];
    closed?: boolean;
    tags?: string[];
    applicants?: {
        count: number | string;
        href: string;
    };
    applyStatus?: string;
    type?: 'archive' | 'bounty' | 'task' | string;
    onApply?: (jobId: string) => void;
    onView?: (jobId: string) => void;
    settings?: {
        onEdit?: () => void;
        onArchive?: () => void;
        onSave?: () => void;
        onRemove?: () => void;
    };
}

export const JobsCard: React.FC<JobsCardProps> = ({
    className,
    closed,
    type,
    tags = [],
    payout = [],
    applicants,
    applyStatus,
    reviewer,
    title,
    daoName,
    onApply,
    onView,
    projectName,
    settings,
    winners,
}) => {
    const onClick = (ev: React.MouseEvent<HTMLDivElement>) => {
        let target = ev.target as HTMLDivElement;
        if(!target.closest('button') && !target.closest('[data-prevent]')) {
            onView?.('1');;
        }    
    }

    return (
        <div 
            className={clsx(css.card, className)}
            onClick={onClick}
        >
            <div className={css.card_main}>
                {type && <h4 className={css.card_type}>{type}</h4>}
                <h3 className={css.card_title} data-class="title">
                    {title}
                </h3>
                <p className={css.card_nameAndDao}>
                    {projectName && <span>{projectName}</span>}
                    {daoName && <span>{daoName}</span>}
                </p>
                {tags.length > 0 && <JobsTags className={css.tags} tags={tags} />}
            </div>

            <ul
                className={clsx(
                    css.info,
                    !onApply && !applicants && css.infoExpand,
                    (!payout || winners === undefined) && css.infoShrink
                )}
            >
                <li className={css.info_item}>
                    <div className={css.info_image}>
                        <img src="/img/icons/user-1.png" alt="user" className="img-cover" />
                    </div>
                    <p className={css.info_label}>Reviewer</p>
                </li>
                {!!winners && (
                    <li className={css.info_item}>
                        <div className={css.info_text}>{winners}</div>
                        <p className={css.info_label}>Winners</p>
                    </li>
                )}
                {payout && (
                    <li className={css.info_item} data-prevent>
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

            {onApply && !closed && (
                <button className={css.big_button} onClick={onApply.bind(null, '1')}>
                    <span>Apply</span>
                </button>
            )}

            {applicants && !closed && (
                <NavLink to={applicants?.href || '/jobs'} className={css.big_button}>
                    <span>Applicants ({applicants?.count || 0})</span>
                </NavLink>
            )}

            {closed && (
                <div className={css.closed_label}>
                    <span>Job Closed</span>
                </div>
            )}

            {settings && Object.keys(settings).length > 1 && (
                <SettingsDropdown className={css.settings}>
                    {settings.onEdit && (
                        <SettingsDropdown.Item
                            className={css.settings_option}
                            onClick={settings.onEdit}
                        >
                            <EditIcon />
                            <span>Edit</span>
                        </SettingsDropdown.Item>
                    )}
                    {settings.onArchive && (
                        <SettingsDropdown.Item
                            className={css.settings_option}
                            onClick={settings.onArchive}
                        >
                            <FolderIcon />
                            <span>Archive</span>
                        </SettingsDropdown.Item>
                    )}
                    {settings.onSave && (
                        <SettingsDropdown.Item
                            className={css.settings_option}
                            onClick={settings.onSave}
                        >
                            <SaveIcon />
                            <span>Save</span>
                        </SettingsDropdown.Item>
                    )}
                    {settings.onRemove && (
                        <SettingsDropdown.Item
                            className={css.settings_option}
                            onClick={settings.onRemove}
                        >
                            <TrashIcon />
                            <span>Delete</span>
                        </SettingsDropdown.Item>
                    )}
                </SettingsDropdown>
            )}

            {settings && Object.keys(settings).length === 1 && (
                <button
                    className={css.set_btn}
                    onClick={
                        settings.onArchive ||
                        settings.onEdit ||
                        settings.onRemove ||
                        settings.onSave
                    }
                >
                    {settings.onArchive && <SaveIcon />}
                    {settings.onSave && <FolderIcon />}
                    {settings.onRemove && <TrashIcon2 />}
                    {settings.onEdit && <EditIcon />}
                </button>
            )}

            {applyStatus !== undefined && (
                <div className={css.apply_status} data-status={applyStatus.toLowerCase()}>
                    <span>{applyStatus}</span>
                </div>
            )}
        </div>
    );
};
