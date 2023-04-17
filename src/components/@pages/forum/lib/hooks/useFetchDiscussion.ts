import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    DiscussionResponse,
    Message,
    MessageResponse,
    NotificationsEnums,
} from '@samudai_xyz/gateway-consumer-types';
import {
    useAddParticipantMutation,
    useRemoveParticipantMutation,
    useLazyCheckIsParticipantQuery,
    useLazyGetDiscussionsByMemberIdQuery,
    useLazyGetMessagesQuery,
    useArchiveForumMutation,
    useBookmarkForumMutation,
    useAddParticipantBulkMutation,
} from 'store/services/Discussion/discussion';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import sendNotification from 'utils/notification/sendNotification';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import { bookmarkCount, bookmarkedDiscussions, updateBookmarkCount, updateBookmarkedDiscussions, updateComments } from 'store/features/discussion/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';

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
    const [addParticipantsBulk] = useAddParticipantBulkMutation();
    const [removeParticipant] = useRemoveParticipantMutation();
    const [archiveForum] = useArchiveForumMutation();
    const [bookmarkForum] = useBookmarkForumMutation();
    const [loading, setLoading] = useState(false);
    const [check] = useLazyCheckIsParticipantQuery();
    const [discussion, setDiscussion] = useState<DiscussionResponse | null>(null);
    const [buzzing, setBuzzing] = useState<DiscussionResponse[]>([]);
    const { daoid } = useParams();
    const pinnedCount = useTypedSelector(bookmarkCount);
    const pinnedDiscussions = useTypedSelector(bookmarkedDiscussions);
    const dispatch = useTypedDispatch();

    const fetchDiscussion = async () => {
        setLoading(true);
        try {
            const response = await discussions(`${getMemberId()}/${daoid!}`).unwrap();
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
                let bookmarkCount = 0;
                const bookmarkedDiscussions: string[] = [];
                response.data.forEach((item) => {
                    if (item.pinned) {
                        bookmarkCount += 1;
                        bookmarkedDiscussions.push(item.discussion_id);
                    }
                })
                dispatch(updateBookmarkCount(bookmarkCount));
                dispatch(updateBookmarkedDiscussions(bookmarkedDiscussions));
            }
        } catch (error: any) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchComments = async () => {
        await fetchMessages(postId!)
            .unwrap()
            .then((res) => {
                const reversed = [...(res.data || [])]?.reverse();
                dispatch(updateComments(reversed));
            })
            .catch((err) => {
                console.error(err);
            });
    };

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

    const handleOptOut = async () => {
        try {
            await removeParticipant({
                participant: { discussion_id: postId!, member_id: getMemberId() },
            }).unwrap();
            mixpanel.track('discussion_opt_in', {
                discussion_id: postId!,
                member_id: getMemberId(),
                timestamp: new Date().toUTCString(),
            });
            setShowControl(false);
        } catch (error: any) {
            toast('Failure', 5000, 'Cannot Opt-out', error?.data?.message)();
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

    const closeForum = async () => {
        try {
            await archiveForum({
                discussion_id: postId!,
                closed: true,
                updated_by: getMemberId(),
            }).unwrap();
        } catch (error: any) {
            toast('Failure', 5000, 'Error while archiving forum', error?.data?.message)();
        }
    };

    const updateForum = async (pinned: boolean, callback?: () => void) => {
        if (pinned && pinnedCount >= 4) {
            toast('Failure', 5000, 'Cannot bookmark more than 4 forums', '')();
            return;
        };
        try {
            await bookmarkForum({
                discussion: {
                    discussion_id: postId!,
                    pinned,
                    updated_by: getMemberId(),
                }
            }).unwrap();
            const updatedCount = pinned ? pinnedCount + 1 : pinnedCount - 1;
            dispatch(updateBookmarkCount(updatedCount));
            const newPinnedDiscussion = pinned ? [...pinnedDiscussions, postId!] : pinnedDiscussions.filter(item => item !== postId!);
            dispatch(updateBookmarkedDiscussions([...newPinnedDiscussion]));
            callback?.();
        } catch (error: any) {
            toast('Failure', 5000, 'Error while updating bookmark', error?.data?.message)();
        }
    };

    const addParticipants = async (members: string[]) => {
        try {
            await addParticipantsBulk({
                participants: {
                    discussion_id: postId!,
                    participants: members,
                }
            }).unwrap();
        } catch (error: any) {
            toast('Failure', 5000, 'Error while adding participants', error?.data?.message)();
        }
    };

    useEffect(() => {
        fetchDiscussion();
    }, [postId]);

    // useEffect(() => {
    //     fetchComments();
    //     checkOptIn();
    // }, [postId, fetch]);

    // console.log('msg', messages)

    return {
        showControl,
        leads,
        messages,
        discussion,
        loading,
        buzzing,
        handleAddLead,
        handleOptIn,
        handleOptOut,
        fetchDiscussion,
        fetchComments,
        closeForum,
        updateForum,
        addParticipants,
    };
};
