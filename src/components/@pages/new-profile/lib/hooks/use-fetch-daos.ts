import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { selectMemberConnections, selectMemberData, setMemberData } from 'store/features/common/slice';
import { useLazyGetDaoQuery } from 'store/services/Dao/dao';
import { useLazyGetConnectionsByMemberIdQuery, useLazyGetConnectionsByReceiverIdQuery, useUpdateConnectionMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import { MemberResponse, MembersEnums } from '@samudai_xyz/gateway-consumer-types';

export const useFetchProfileDaos = () => {
    const [daos, setDaos] = useState<any[]>([]);
    const [memberConnections, setMemberConnections] = useState<MemberResponse[]>([]);
    const [memberRequests, setMemberRequests] = useState<MemberResponse[]>([]);
    
    const [getDao] = useLazyGetDaoQuery();
    const { memberid } = useParams();
    const [getConnections, {isLoading}] = useLazyGetConnectionsByMemberIdQuery();
    const [getRequests] = useLazyGetConnectionsByReceiverIdQuery();
    const [updateConnection] = useUpdateConnectionMutation();
    const sameMember = getMemberId() === memberid;
    const connections = useTypedSelector(selectMemberConnections);
    const memberData = useTypedSelector(selectMemberData);
    
    const dispatch = useTypedDispatch();

    const fetchDao = async () => {
        if (!!memberid) {
            try {
                const response = await getDao(memberid!).unwrap();
                setDaos(response?.data || []);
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

    const acceptConnection = async (id: string) => {
        const payload = {
            connection: {
                sender_id: id,
                receiver_id: getMemberId(),
                status: MembersEnums.InviteStatus.ACCEPTED
            }
        }

        await updateConnection(payload)
            .unwrap()
            .then(() => {
                toast('Success', 5000, 'Request accepted', '')();
                // dispatch(setMemberData({
                //     member: memberData,
                //     connections: {
                //         ...connections,
                //         connections: [...connections?.connections || [], memberRequests.find(member => member.member_id === id)]
                //     } }));
            })
            .catch(err => {
                toast('Failure', 5000, 'Failed to accept request', '')();
            });
    }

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
                    setMemberConnections(res.data?.connections || []);
                });
        }
    }, [memberid]);

    return {
        loading: isLoading,
        connections: connections?.connections || [],
        memberConnections,
        memberRequests,
        daos,
        acceptConnection,
    };
};
