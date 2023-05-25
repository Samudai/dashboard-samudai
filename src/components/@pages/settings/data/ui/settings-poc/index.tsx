import Sprite from 'components/sprite';
import { useMembers } from 'hooks/use-members';
import { useClickOutside } from 'hooks/useClickOutside';
import React from 'react';
import Input from 'ui/@form/Input/Input';
import Highlighter from 'ui/Highlighter/Highlighter';
import { IMember } from 'utils/types/User';
import css from './settings-poc.module.scss';

interface SettingsPocProps {
    value: IMember | null;
    onChange: (val: IMember | null) => void;
}

export const SettingsPoc: React.FC<SettingsPocProps> = ({
    value,
    onChange,
}) => {
    const { handleChange, inputValue,  list, clearData } = useMembers();
    const ref = useClickOutside<HTMLDivElement>(() => clearData());

    const handleClick = (member: IMember) => {
        onChange(member);
        clearData();
    }

    return (
        <div 
            className={css.root} 
            ref={ref}
        >
            <Input 
                value={inputValue}
                onChange={handleChange}
                className={css.input}
                icon={
                    <Sprite 
                        className={css.input_icon}
                        url="/img/sprite.svg#magnifier" 
                    />
                }
                placeholder="Search..."
            />

            {list.length > 0 && (
                <ul className={css.dropdown}>
                    {list.map((member) => (
                        <li 
                            className={css.dropdown_item}
                            onClick={handleClick.bind(null, member)}
                            key={member.member_id}
                        >
                            <div className={css.dropdown_picture}>
                                <img 
                                    src={member.profile_picture || '/img/icons/user-2.png'}
                                    alt="member"
                                />
                            </div>

                            <p className={css.dropdown_name}>
                                <Highlighter 
                                    search={inputValue}
                                    text={member.name || member.username}
                                />
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}