import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { selectMemberConnections } from 'store/features/common/slice';
import { useLazyGetDaoQuery } from 'store/services/Dao/dao';
import { useLazyGetConnectionsByMemberIdQuery, useLazyGetConnectionsByReceiverIdQuery } from 'store/services/userProfile/userProfile';
import { useTypedSelector } from 'hooks/useStore';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import { MemberResponse } from '@samudai_xyz/gateway-consumer-types/dist/types';

export const useFetchProfileDaos = () => {
    const [getDao] = useLazyGetDaoQuery();
    const { memberid } = useParams();
    const [daos, setDaos] = useState<any[]>([]);
    const [getConnections] = useLazyGetConnectionsByMemberIdQuery();
    const [getRequests] = useLazyGetConnectionsByReceiverIdQuery();
    const sameMember = getMemberId() === memberid;
    const connections = useTypedSelector(selectMemberConnections);
    const [memberConnections, setMemberConnections] = useState<MemberResponse[]>([]);
    const [memberRequests, setMemberRequests] = useState<MemberResponse[]>([]);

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
        if (memberid) {
            getRequests(memberid)
                .unwrap()
                .then((res) => setMemberRequests(res.data?.connections || []));
        }
        if (!sameMember) {
            getConnections(memberid!, true)
                .unwrap()
                .then((res) => {
                    console.log(res);
                    setMemberConnections(res.data?.connections || []);
                });
        }
    }, [memberid]);

    return {
        connections,
        memberConnections,
        memberRequests,
        daos,
    };
};
