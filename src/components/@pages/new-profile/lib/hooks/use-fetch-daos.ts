import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { selectMemberConnections } from 'store/features/common/slice';
import { useLazyGetDaoQuery } from 'store/services/Dao/dao';
import { useLazyGetConnectionsByMemberIdQuery } from 'store/services/userProfile/userProfile';
import { useTypedSelector } from 'hooks/useStore';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';

export const useFetchProfileDaos = () => {
    const [getDao] = useLazyGetDaoQuery();
    const { memberid } = useParams();
    const [daos, setDaos] = useState<any[]>([]);
    const [getConnections] = useLazyGetConnectionsByMemberIdQuery();
    const sameMember = getMemberId() === memberid;
    const connections = useTypedSelector(selectMemberConnections);
    const [memberConnections, setMemberConnections] = useState<any>();

    const fetchDao = async () => {
        if (!!memberid) {
            try {
                const response = await getDao(memberid!).unwrap();
                console.log('response:', response);
                setDaos(response?.data || []);

                console.log('dao list', response);
            } catch (err: any) {
                toast(
                    'Failure',
                    5000,
                    'Something went wrong in fetching total DAOs',
                    err?.data?.message
                )();
            }
        }
    };
    useEffect(() => {
        fetchDao();
        if (!sameMember) {
            getConnections(memberid!, true)
                .unwrap()
                .then((res) => {
                    setMemberConnections(res.data);
                });
        }
    }, []);

    return {
        connections,
        memberConnections,
        daos,
    };
};
