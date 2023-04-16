import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import clsx from 'clsx';
import usePopup from 'hooks/usePopup';
import {
    ForumCommentsPanel,
    ForumInvite,
    ForumPost,
    ForumPostCard,
    ForumPostInfo,
    useDiscussionCreate,
    useFetchDiscussion,
} from 'components/@pages/forum';
import { ForumComments } from 'components/@pages/forum';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import UserAddIcon from 'ui/SVG/UserAddIcon';
import Head from 'ui/head';
import css from './buzzing.module.scss';
import { comments } from 'store/features/discussion/slice';
import { useTypedSelector } from 'hooks/useStore';
import { deserialize } from 'components/editor';

interface IMember {
    member_id?: string;
    profile_picture?: string | null;
    username: string;
    name?: string;
}

const Buzzing: React.FC = () => {
    const { daoid, discussionId } = useParams<{ daoid: string; discussionId: string }>();
    const {
        loading,
        discussion,
        buzzing,
        showControl,
        fetchComments,
        fetchDiscussion,
    } = useFetchDiscussion(discussionId);
    const [participants, setParticipants] = useState<IMember[]>([]);
    const inviteModal = usePopup();
    const handleCreate = useDiscussionCreate(() => {
        fetchDiscussion?.();
        inviteModal.close();
    }, discussionId);

    const messages = useTypedSelector(comments);

    const handleAddParticipant = () => {
        if (discussion) {
            handleCreate({
                title: discussion.topic,
                description: discussion.description!,
                description_raw: discussion.description_raw || '',
                participants: participants,
                tags: discussion.tags!,
                category: discussion.category,
                closed: discussion.closed,
                discussion_id: discussion.discussion_id,
            }, true).then(inviteModal.close);
        }
    }

    useEffect(() => {
        if (discussion?.participants) setParticipants(discussion?.participants);
    }, [discussion]);

    useEffect(() => {
        fetchComments();
    }, [discussionId]);

    return (
        <div className={css.post}>
            {loading && <Loader />}
            {!loading && discussion && (
                <>
                    <Head
                        breadcrumbs={[
                            { name: 'Workspace' },
                            { name: 'Dashboard', href: `/${daoid}/dashboard/1` },
                            { name: 'Forum', href: `/${daoid}/forum` },
                            { name: 'Buzzing', href: `/${daoid}/forum/${discussionId}` },
                        ]}
                    >
                        <div className={css.post_head}>
                            <Head.Title title={discussion.topic} />
                            <Button className={css.post_head_addBtn} onClick={inviteModal.open}>
                                <UserAddIcon />
                                <span>Add</span>
                            </Button>
                        </div>
                    </Head>

                    <div className={css.post_content}>
                        <div className={clsx('container', css.post_container)}>
                            <div className={css.post_expand}>
                                <ForumPostCard
                                    data={discussion}
                                    optIn={showControl}
                                    discussionId={discussionId!}
                                />
                                <div className={css.post_comments}>
                                    <ForumComments comments={messages} />
                                    <div className={css.post_comments_panel}>
                                        <ForumCommentsPanel 
                                            discussionId={discussion.discussion_id}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className={css.post_right}>
                                <ForumPostInfo
                                    views={88}
                                    comments={messages.length}
                                    author={discussion.created_by}
                                    lastUpdated={discussion.updated_at}
                                />
                                <h3 className={css.post_buzzing_title}>Buzzing</h3>
                                <ul className={css.post_buzzing_list}>
                                    {buzzing.slice(0, 5).map((post, id) => (
                                        <li className={css.post_buzzing_item} key={id}>
                                            <ForumPost data={post} small />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </>
            )}
            <PopupBox
                active={inviteModal.active}
                onClose={inviteModal.close}
                children={
                    <ForumInvite 
                        members={ participants }
                        onClose={ inviteModal.close } 
                        onMemberChange={(participants) => setParticipants(participants)}
                        onSubmit={ handleAddParticipant }
                    />
                }
            />
        </div>
    );
};

export default Buzzing;
