import React from 'react';
import { ProjectTasksWithColumn } from 'components/@pages/projects/lib';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import css from './head.module.scss';

interface HeadProps {
    data: ProjectTasksWithColumn<any>[];
}

export const Head: React.FC<HeadProps> = ({ data }) => {
    return (
        <header className={css.header}>
            <ul className={css.header_list}>
                {data.map((column) => (
                    <li className={css.header_item} key={column.column.column_id}>
                        <h3 className={css.header_title}>
                            <span className={css.header_title_text}>{column.column.name}</span>
                            <span className={css.header_title_count}>{column.items.length}</span>
                        </h3>
                        <SettingsDropdown className={css.header_settings}>
                            <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                            <SettingsDropdown.Item>Option 2</SettingsDropdown.Item>
                            <SettingsDropdown.Item>Option 3</SettingsDropdown.Item>
                        </SettingsDropdown>
                    </li>
                ))}
            </ul>
        </header>
    );
};
