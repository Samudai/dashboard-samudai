import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    DiscussionResponse,
    MessageResponse,
    NotificationsEnums,
} from '@samudai_xyz/gateway-consumer-types';
import {
    useAddParticipantMutation,
    useLazyCheckIsParticipantQuery,
    useLazyGetDiscussionsByMemberIdQuery,
    useLazyGetMessagesQuery,
} from 'store/services/Discussion/discussion';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import sendNotification from 'utils/notification/sendNotification';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';

interface IMember {
    member_id: string;
    profile_picture: string | null;
    username: string;
    name: string;
}

export const useFetchDiscussion = (postId?: string) => {
    const [discussions] = useLazyGetDiscussionsByMemberIdQuery();
    const [messages, setMessages] = useState<MessageResponse[]>([]);
    const [leads, setLeads] = useState<IMember[]>([]);
    const [showControl, setShowControl] = useState(false);
    const [fetchMessages, { isSuccess }] = useLazyGetMessagesQuery();
    const [addParticipant] = useAddParticipantMutation();
    const [loading, setLoading] = useState(false);
    const [check] = useLazyCheckIsParticipantQuery();
    const [discussion, setDiscussion] = useState<DiscussionResponse | null>(null);
    const [buzzing, setBuzzing] = useState<DiscussionResponse[]>([]);
    const { daoid } = useParams();

    const fetchDiscussion = async () => {
        setLoading(true);
        try {
            const response = await discussions(`${getMemberId()}?daoId=${daoid!}`).unwrap();
            if (response.data) {
                let list: DiscussionResponse[] = [];
                let currentDiscussion: DiscussionResponse | null = null;
                for(let discussion of response.data) {
                    if(discussion.discussion_id === postId) {
                        currentDiscussion = discussion;
                    } else {
                        list.push(discussion);
                    }
                }
                setDiscussion(currentDiscussion);
                setBuzzing(list);
            }
        } catch (error: any) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchComments = useCallback(async () => {
        fetchMessages(postId!)
            .unwrap()
            .then((res) => {
                if (isSuccess) {
                    const reversed = [...(res.data || [])]?.reverse();
                    console.log('reversed', reversed);
                    setMessages(reversed);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [fetchMessages, postId, isSuccess]);

    const handleOptIn = async () => {
        setShowControl(true);
        try {
            await addParticipant({
                participant: { discussion_id: postId!, member_id: getMemberId() },
            }).unwrap();
            mixpanel.track('discussion_opt_in', {
                discussion_id: postId!,
                member_id: getMemberId(),
                timestamp: new Date().toUTCString(),
            });
        } catch (error: any) {
            setShowControl(false);
            toast('Failure', 5000, 'Cannot Opt-In', error?.data?.message)();
        }
    };

    const checkOptIn = async () => {
        const res = await check({ discussionId: postId!, memberId: getMemberId() }).unwrap();
        if (res?.data?.is_participant) {
            setShowControl(res?.data?.is_participant);
        } else {
            setShowControl(false);
        }
    };

    const handleAddLead = (user: IMember) => {
        toast('Success', 3000, 'Invitation Sent', '')();
        sendNotification({
            to: [user?.member_id],
            for: NotificationsEnums.NotificationFor.MEMBER,
            from: getMemberId(),
            origin: '/discussions',
            by: NotificationsEnums.NotificationCreatedby.MEMBER,
            metadata: {
                id: postId!,
                // id: paymentMock.payment_id,
            },
            type: NotificationsEnums.SocketEventsToService.INVITED_TO_DISCUSSION,
        });
        setLeads([]);
    };

    useEffect(() => {
        fetchDiscussion();
    }, [postId]);

    useEffect(() => {
        fetchComments();
        checkOptIn();
    }, [postId, fetch]);

    console.log('msg', messages)

    return {
        showControl,
        leads,
        messages,
        discussion,
        loading,
        buzzing,
        handleAddLead,
        handleOptIn,
        fetchDiscussion,
        fetchComments
    };
};
