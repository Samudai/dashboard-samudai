import { SortByStatus } from 'components/@pages/projects/lib';
import React from 'react';
import css from './head.module.scss';

interface HeadProps {
    data: SortByStatus[];
}

export const Head: React.FC<HeadProps> = ({ data }) => {
    return (
        <header className={css.header}>
            <ul className={css.header_list}>
                {data.map(column => (
                    <li className={css.header_item} key={column.column}>
                        <h3 className={css.header_title}>
                            <span className={css.header_title_text}>{column.column}</span>
                            <span className={css.header_title_count}>{column.items.length}</span>
                        </h3>
                    </li>
                ))}
            </ul>
        </header>
    );
}