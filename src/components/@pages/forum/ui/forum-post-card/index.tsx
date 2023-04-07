import React from 'react';
import { DiscussionResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import dayjs from 'dayjs';
import Button from 'ui/@buttons/Button/Button';
import MarkIcon from 'ui/SVG/MarkIcon';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import css from './forum-post-card.module.scss';
import { deserialize, Editor } from 'components/editor';

interface ForumPostCardProps {
    data: DiscussionResponse;
    optIn: boolean;
    onOptIn: () => void;
}

export const ForumPostCard: React.FC<ForumPostCardProps> = ({ data, optIn, onOptIn }) => {
    return (
        <div className={css.card}>
            <header className={css.card_head}>
                <div className={css.card_author}>
                    <img
                        src={data.created_by.profile_picture || '/img/icons/user-4.png'}
                        alt="author"
                        className={css.card_author_picture}
                    />
                    <div className={css.card_author_col}>
                        <p className={css.card_author_name}>{data.created_by.name || '???'}</p>
                        <p className={css.card_author_date}>{dayjs(data.created_at).fromNow()}</p>
                    </div>
                </div>

                <div
                    className={clsx(
                        css.card_label,
                        css[`card_label_` + data.category.toLowerCase()]
                    )}
                >
                    {data.category}
                </div>

                <SettingsDropdown className={css.card_settings}>
                    <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                    <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                    <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                </SettingsDropdown>
            </header>

            <Editor 
                readOnly
                className={css.card_description}
                classNameEditor={css.card_description_editor}
                value={deserialize(data.description)}
            />

            <footer className={css.card_footer}>
                <div className={css.card_tags_box}>
                    <ul className={css.card_tags}>
                        <li className={css.card_tags_item}>Design</li>
                        <li className={css.card_tags_item}>Product Design</li>
                        <li className={css.card_tags_item}>DAO Members</li>
                        <li className={css.card_tags_item}>DAOs</li>
                    </ul>
                </div>

                {!optIn && (
                    <Button color="green" className={css.card_joinBtn} onClick={onOptIn}>
                        <span>Join</span>
                    </Button>
                )}
                {optIn && (
                    <div className={clsx(css.card_joinBtn, css.card_joinedBtn)}>
                        <MarkIcon />
                        <span>Joined</span>
                    </div>
                )}
            </footer>
        </div>
    );
};
