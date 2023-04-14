import { useParams } from 'react-router-dom';
import usePopup from 'hooks/usePopup';
import { ForumCreate, ForumFilter, ForumPost, useFilter, useForum } from 'components/@pages/forum';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import ChartIcons from 'ui/SVG/chart';
import Head from 'ui/head';
import css from './forum.module.scss';
import { useMemo } from 'react';
import { useTypedSelector } from 'hooks/useStore';
import { bookmarkedDiscussions } from 'store/features/discussion/slice';

const Forum = () => {
    const { items, loaded, fetchDiscussions } = useForum();
    const { filter, filterDiscussions, toggleCategory, toggleTags, updateFilter } = useFilter([
        'User Flow',
        'User Research',
        'Design Systems',
        'UI/UX',
    ]);
    const { daoid } = useParams();
    const createModal = usePopup();
    const pinnedDiscussions = useTypedSelector(bookmarkedDiscussions);

    const getBookmarkedDiscussions = useMemo(() => {
        return items.filter((item) => pinnedDiscussions.includes(item.discussion_id)).map((item) => (
            <li className={css.forum_attached_item} key={item.discussion_id}>
                <ForumPost data={item} small />
            </li>
        ))
    }, [items, pinnedDiscussions])

    return (
        <div className={css.forum}>
            <Head
                breadcrumbs={[
                    { name: 'Workspace' },
                    { name: 'Dashboard', href: `/${daoid}/dashboard/1` },
                    { name: 'Forum' },
                ]}
            >
                <div className={css.forum_head}>
                    <Head.Title title="Forum" />

                    <p className={css.forum_head_posts}>
                        <ChartIcons.Increase />
                        <span>{items?.length} Posts</span>
                    </p>

                    <div className={css.forum_head_filterBtn}>
                        <ForumFilter
                            toggleCategories={toggleCategory}
                            toggleTags={toggleTags}
                            filter={filter}
                            tags={['All', 'User Flow', 'User Research', 'Design Systems', 'UI/UX']}
                        />
                    </div>

                    <Button
                        className={css.forum_head_createBtn}
                        color="orange"
                        onClick={createModal.open}
                    >
                        <PlusIcon />
                        <span>Create New</span>
                    </Button>
                </div>
            </Head>
            {loaded && <Loader />}
            {!loaded && (
                <div className={css.forum_content}>
                    <div className="container">
                        <ul className={css.forum_attached}>
                            {getBookmarkedDiscussions}
                        </ul>

                        <ul className={css.forum_list}>
                            {filterDiscussions(items).map((post) => (
                                <li className={css.forum_post} key={post.discussion_id}>
                                    <ForumPost data={post} />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
            <PopupBox
                active={createModal.active}
                onClose={createModal.close}
                children={
                    <ForumCreate
                        refetchDiscussions={fetchDiscussions}
                        onClose={createModal.close}
                    />
                }
            />
        </div>
    );
};

export default Forum;
