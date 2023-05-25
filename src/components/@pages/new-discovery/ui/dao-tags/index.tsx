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

                if (data) {
                    return (
                        <li className={css.tags_item} key={item}>
                            <svg>
                                <use href={`/img/sprites/discovery.svg${data.icon}`}></use>
                            </svg>
                            <span style={{ color: data.color }}>{data.name}</span>
                        </li>
                    );
                }

                return (
                    <li className={css.tags_item} key={item}>
                        <svg>
                            <use href={`/img/sprites/discovery.svg#default`}></use>
                        </svg>
                        <span style={{ color: 'white' }}>{item}</span>
                    </li>
                );       
            })}

            {Boolean(countHideTags > 0) && (
                <li className={css.tags_item}>
                    <span>+{countHideTags} More</span>
                </li>
            )}
        </ul>
    );
};
