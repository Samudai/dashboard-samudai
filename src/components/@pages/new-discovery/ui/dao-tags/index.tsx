import Sprite from 'components/sprite';
import React from 'react';
import { getTagData } from '../../lib/utils';
import css from './dao-tags.module.scss';

interface DaoTagsProps {
    tags: string[];
}

export const DaoTags: React.FC<DaoTagsProps> = ({
    tags
}) => {
    const countHideTags = tags.length - 2;
    
    return (
        <ul className={css.tags}>
            {tags.slice(0, 2).map((item) => {
                const data = getTagData(item);

                if (!data) return null;

                return (
                    <li className={css.tags_item} key={item}>
                        <Sprite url={`/img/sprites/discovery.svg${data.icon}`} />
                        <span style={{ color: data.color }}>{data.name}</span>
                    </li>
                );
            })}

            {countHideTags && (
                <li className={css.tags_item}>
                    <span>+{countHideTags} More</span>
                </li>
            )}
        </ul>
    );
};
