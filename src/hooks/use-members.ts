import { useEffect, useState } from 'react';
import { selectActiveDao } from 'store/features/common/slice';
import { useLazySearchMemberByDaoQuery } from 'store/services/Search/Search';
import useInput from 'hooks/useInput';
import useDelayedSearch from './useDelayedSearch';
import { useTypedSelector } from './useStore';
import { IMember } from '@samudai_xyz/gateway-consumer-types/dist/types/project/types';

export const useMembers = () => {
    const [searchDaoMember] = useLazySearchMemberByDaoQuery();
    const activeDAO = useTypedSelector(selectActiveDao);
    const [inputValue, setInputValue] = useInput('');
    const [list, setList] = useState<IMember[]>([]);

    const searchDelay = useDelayedSearch(async (input: string) => {
        let value = input.toLowerCase().trim();
        const res = await searchDaoMember({ daoId: activeDAO, value }).unwrap();
        setList(res?.data || []);
        // if (value !== '') {
        //     const res = await searchDaoMember({ daoId: activeDAO, value }).unwrap();
        //     setList(res?.data || []);
        // } else {
        //     setList([]);
        // }
    }, 250);

    const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(ev);
        searchDelay(ev.target.value);
    };

    useEffect(() => {
        searchDelay('');
    }, [])

    return {
        list,
        inputValue,
        handleChange,
    };
};
