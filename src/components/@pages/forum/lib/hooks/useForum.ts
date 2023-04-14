import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    AccessEnums,
    DiscussionEnums,
    DiscussionResponse,
} from '@samudai_xyz/gateway-consumer-types/';
import { selectAccess } from 'store/features/common/slice';
import { useLazyGetDaoByDaoIdQuery } from 'store/services/Dao/dao';
import { useLazyGetDiscussionsByMemberIdQuery } from 'store/services/Discussion/discussion';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { getMemberId } from 'utils/utils';
import { updateBookmarkCount } from 'store/features/discussion/slice';

export const useForum = () => {
    const [discussions] = useLazyGetDiscussionsByMemberIdQuery();
    const [daoData] = useLazyGetDaoByDaoIdQuery();
    const { daoid } = useParams();
    const [items, setItems] = useState<DiscussionResponse[]>([]);
    const [items1, setItems1] = useState<DiscussionResponse[]>([]);
    const [filter, setFilter] = useState<string[]>(
        Object.values(DiscussionEnums.DiscussionCategory).map((val) => val.toLowerCase())
    );
    const [change, setChange] = useState(false);
    const access = useTypedSelector(selectAccess) === AccessEnums.AccessType.MANAGE_DAO;
    const [loaded, setLoaded] = useState(false);
    const [daoName, setDaoName] = useState('Dao');

    const dispatch = useTypedDispatch();

    const fetchDiscussions = async () => {
        try {
            const response = await discussions(`${getMemberId()}?daoId=${daoid!}`).unwrap();
            setItems(response?.data);
            setItems1(response?.data);
            let bookmarkCount = 0;
            response.data.forEach((item) => {
                if (item.pinned) {
                    bookmarkCount += 1;
                }
            })
            dispatch(updateBookmarkCount(bookmarkCount));
        } catch (error) {
            console.log(error);
        }
    };

    const fetchDao = async () => {
        try {
            const data = await daoData(daoid!).unwrap();
            setDaoName(data.data!.dao.name);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        (async () => {
            setLoaded(true)
            await fetchDiscussions();
            await fetchDao();
            setLoaded(false);
        })();
    }, [daoid]);

    return {
        loaded,
        items,
        items1,
        fetchDiscussions
    };
};
