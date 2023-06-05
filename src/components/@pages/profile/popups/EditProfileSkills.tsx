import { useState } from 'react';
import Select from 'react-select';
import clsx from 'clsx';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import useDelayedSearch from 'hooks/useDelayedSearch';
import UserSkill from 'ui/UserSkill/UserSkill';
import styles from '../styles/EditProfileSkills.module.scss';

interface EditProfileSkillsProps {
    className?: string;
    skills: string[];
    title?: string;
    subtitle?: string;
    onAddSkill: (skill: string) => void;
    onRemoveSkill: (skill: string) => void;
}

const EditProfileSkills: React.FC<EditProfileSkillsProps> = ({
    className,
    title = 'Add new skills',
    subtitle = 'Your skills',
    skills,
    onAddSkill,
    onRemoveSkill,
}) => {
    const [inputValue, setInputvalue] = useState('');
    const [list, setList] = useState<string[]>([]);

    const getSkills = useDelayedSearch((value: string) => {
        let search = value.trim().toLowerCase();
        if (search !== '') {
            // const skills = SkillHelper.getDafault().filter((skill) =>
            //   skill.name.toLowerCase().includes(search)
            // );
            setList([]);
        } else {
            setList([]);
        }
    }, 250);

    const handleChange = (value: string) => {
        setInputvalue(value);
        getSkills(value);
    };

    return (
        <div className={clsx(styles.root, className)}>
            <h3 className={styles.title}>{title}</h3>
            <Select
                value={null}
                placeholder="Input skill"
                inputValue={inputValue}
                onInputChange={handleChange}
                options={list.map((item) => item)}
                onChange={(skill) => {
                    onAddSkill(skill as string);
                }}
                formatOptionLabel={(data: string) => (
                    <UserSkill skill={data} className={styles.option} />
                )}
                className={styles.input}
                styles={{
                    ...selectStyles,
                    input: (base, state) => ({
                        ...selectStyles.input?.(base, state),
                        color: colors.white,
                        gridArea: '1/1/2/3'
                    }),
                    dropdownIndicator: () => ({ display: 'none' }),
                }}
            />
            <h3 className={clsx(styles.title, styles.titleSkill)}>{subtitle}</h3>
            <ul className={styles.skills}>
                {skills.map((skill) => (
                    <li className={styles.skillItem} key={skill}>
                        <UserSkill skill={skill} onRemove={() => onRemoveSkill(skill)} />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default EditProfileSkills;
