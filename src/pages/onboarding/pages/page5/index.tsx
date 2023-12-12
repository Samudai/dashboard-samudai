import Input from 'ui/@form/Input/Input1';
import { useState } from 'react';
import css from './page5.module.scss';
import { useGetDaoTagsQuery } from 'store/services/Discovery/Discovery';
import DaoTypeSelect from './DaoTypeSelect';
import { toast } from 'utils/toast';

interface Page5Props {
    type: 'contributor' | 'admin';
    callback: (name: string, daoName: string, tags: string[]) => Promise<void>;
}

const Page5: React.FC<Page5Props> = ({ type, callback }) => {
    const [name, setName] = useState('');
    const [daoName, setDaoName] = useState('');
    const [tags, setTags] = useState<string[]>([]);

    const { data: allTags } = useGetDaoTagsQuery();

    const handleAddTag = (tag: string) => {
        setTags((tags) => [...tags, tag]);
    };

    const handleRemoveTag = (tag: string) => {
        setTags((tags) => tags.filter((t) => t !== tag));
    };

    const handleClick = () => {
        if (!name) return toast('Attention', 5000, 'Please enter your good name.', '');
        if (type === 'admin' && !daoName)
            return toast('Attention', 5000, 'Please enter your DAO name.', '');
        if (type === 'admin' && !tags.length)
            return toast('Attention', 5000, 'Please select atlease one dao type.', '');

        callback(name, daoName, tags);
    };

    return (
        <div className={css.container}>
            <div className={css.header}>DETAILS</div>
            <ul className={css.questions}>
                <li className={css.questions_list}>
                    <div className={css.questions_title}>What’s your good name?</div>
                    <Input
                        className={css.questions_input}
                        style={{ fontSize: '18px' }}
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </li>
                {type === 'admin' && (
                    <>
                        <li className={css.questions_list}>
                            <div className={css.questions_title}>What’s your DAO Name?</div>
                            <Input
                                className={css.questions_input}
                                style={{ fontSize: '18px' }}
                                placeholder="DAO Name"
                                value={daoName}
                                onChange={(e) => setDaoName(e.target.value)}
                            />
                        </li>
                        <li className={css.questions_list}>
                            <div className={css.questions_title}>What type of DAO?</div>
                            <DaoTypeSelect
                                skills={tags}
                                hints={allTags?.data?.tags || []}
                                onAddSkill={handleAddTag}
                                onRemoveSkill={handleRemoveTag}
                                placeholder="Investment, Service, NFT, Research"
                            />
                        </li>
                    </>
                )}
            </ul>
            <button className={css.footer_button} onClick={handleClick}>
                Continue
            </button>
        </div>
    );
};

export default Page5;
