import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    AccessEnums,
    DiscussionEnums,
    DiscussionResponse,
} from '@samudai_xyz/gateway-consumer-types/';
import { selectAccess } from 'store/features/common/slice';
import { useLazyGetDaoByDaoIdQuery } from 'store/services/Dao/dao';
import { useLazyGetDiscussionsByMemberIdQuery, useLazyGetTagsQuery } from 'store/services/Discussion/discussion';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { getMemberId } from 'utils/utils';
import { updateBookmarkCount, updateTags } from 'store/features/discussion/slice';

export const useForum = () => {
    const [discussions] = useLazyGetDiscussionsByMemberIdQuery();
    const [tags] = useLazyGetTagsQuery();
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
            const response = await discussions(`${getMemberId()}/${daoid!}`).unwrap();
            const discussion = response.data;
            setItems(discussion);
            setItems1(discussion);
            let bookmarkCount = 0;
            discussion.forEach((item) => {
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

    const fetchTags = async () => {
        try {
            const res = await tags(daoid!).unwrap();
            if (res.data) {
                dispatch(updateTags(res.data));
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        (async () => {
            setLoaded(true)
            await fetchDiscussions();
            await fetchDao();
            await fetchTags();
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
