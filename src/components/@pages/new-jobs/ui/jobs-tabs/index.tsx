import clsx from 'clsx';
import React from 'react';
import css from './jobs-tabs.module.scss';

interface JobTab {
    name: string;
    count?: number;
    disabled?: boolean;
}

interface JobsTabsProps {
    className?: string;
    activeTab: string;
    tabs: JobTab[];
    onChange?: (tab: JobTab) => void;
}

export const JobsTabs: React.FC<JobsTabsProps> = ({ 
    className,
    activeTab,
    onChange,
    tabs,
}) => {
    return (
        <div className={clsx(css.tabs, className)}>
            <ul className={css.tabs_list}>
                {tabs.map(item => (
                    <li 
                        className={clsx(
                            css.tabs_item,
                            activeTab === item.name && css.tabs_itemActive
                        )} 
                        onClick={() => onChange?.(item)}
                        key={item.name}
                    >
                        <span className={css.tabs_name}>{item.name}</span>
                        {item.count && <span className={css.tabs_count}>{item.count}</span>}
                    </li>
                ))}
            </ul>
        </div>
    );
}