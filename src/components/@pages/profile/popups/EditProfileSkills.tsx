import { useState } from 'react';
import Select from 'react-select';
import clsx from 'clsx';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import useDelayedSearch from 'hooks/useDelayedSearch';
import Input from 'ui/@form/Input/Input';
import UserSkill from 'ui/UserSkill/UserSkill';
import { toast } from 'utils/toast';
import styles from '../styles/EditProfileSkills.module.scss';

interface EditProfileSkillsProps {
    className?: string;
    skills: string[];
    title?: string;
    subtitle?: string;
    placeholder?: string;
    hints?: string[];
    disableSubtitle?: boolean;
    onAddSkill: (skill: string) => void;
    onRemoveSkill: (skill: string) => void;
}

const EditProfileSkills: React.FC<EditProfileSkillsProps> = ({
    className,
    title = 'Add new skills',
    subtitle = 'Your skills',
    placeholder = 'Input skill',
    disableSubtitle,
    skills,
    hints,
    onAddSkill,
    onRemoveSkill,
}) => {
    const [inputValue, setInputvalue] = useState('');
    const [list, setList] = useState<string[]>(hints || []);

    // const getSkills = useDelayedSearch((value: string) => {
    //     let search = value.trim().toLowerCase();
    //     if (search !== '') {
    //         // const skills = SkillHelper.getDafault().filter((skill) =>
    //         //   skill.name.toLowerCase().includes(search)
    //         // );
    //         setList([]);
    //     } else {
    //         setList([]);
    //     }
    // }, 250);

    const handleChange = (value: string) => {
        setInputvalue(value);
        let newValue = value.toLowerCase().trim();
        if (newValue.length === 0) {
            setList(hints || []);
            return;
        }
        const newHints = hints?.filter((h) => h.toLowerCase().trim().includes(newValue)) || [];
        if (value.length <= 2) setList(newHints);
        else setList([...newHints, newValue]);
        // getSkills(value);
    };

    const validate = (text: string) => {
        let reg = /^[A-Za-z- ]+$/; // valid alphabet with space
        return reg.test(text);
    };

    return (
        <div className={clsx(styles.root, className)}>
            <h3 className={styles.title}>{title}</h3>
            <Input
                placeholder={placeholder}
                value={inputValue}
                onChange={(e) => handleChange(e.target.value)}
                className={styles.input}
                onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                        event.preventDefault();
                        if (inputValue.trim() === '') return;
                        onAddSkill(inputValue);
                        // if (validate(inputValue.trim())) {
                        //     onAddSkill(inputValue);
                        // } else {
                        //     toast(
                        //         'Failure',
                        //         5000,
                        //         'Skill name cannot contain special characters',
                        //         ''
                        //     )();
                        // }
                        setInputvalue('');
                    }
                }}
                data-analytics-click="add_skills_input"
            />
            {/* <Select
                value={null}
                placeholder="Input skill"
                inputValue={inputValue}
                onInputChange={handleChange}
                options={list.map(item => ({value: item, name: item}))}
                onChange={(skill) => {
                    onAddSkill(skill as string);
                }}
                onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                        event.preventDefault();
                        if (inputValue.trim() === '') return;
                        if (validate(inputValue.trim())) {
                            onAddSkill(inputValue);
                        } else {
                            toast(
                                'Failure',
                                5000,
                                'Skill name cannot contain special characters',
                                ''
                            )();
                        }
                        setInputvalue('');
                    }
                }}
                formatOptionLabel={(data) => (
                    <div className={styles.skillOption}>{data.name}</div>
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
            /> */}
            {!disableSubtitle && (
                <h3 className={clsx(styles.title, styles.titleSkill)}>{subtitle}</h3>
            )}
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
