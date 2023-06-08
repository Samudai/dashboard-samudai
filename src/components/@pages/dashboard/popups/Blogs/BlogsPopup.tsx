import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { mockup_blogs } from 'root/mockup/blogs';
import { selectAccess, selectAccessList } from 'store/features/common/slice';
import { blogData } from 'store/services/Dashboard/model';
import useInput from 'hooks/useInput';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import BlogsAdd from 'components/@popups/BlogsAdd/BlogsAdd';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Magnifier from 'ui/SVG/Magnifier';
import PlusIcon from 'ui/SVG/PlusIcon';
import { IBlog } from 'utils/types/Blogs';
import BlogsPopupItem from './BlogsPopupItem';
import styles from '../../styles/popups/BlogsPopup.module.scss';

interface BlogsPopupProps {
    blogs: blogData[];
    fetchData: () => void;
    onClose1: () => void;
}

const BlogsPopup: React.FC<BlogsPopupProps> = ({ blogs, fetchData, onClose1 }) => {
    const blogsAdd = usePopup();
    const { daoid } = useParams();
    const access =
        useTypedSelector(selectAccessList)?.[daoid!] === AccessEnums.AccessType.MANAGE_DAO;

    return (
        <Popup
            className={styles.root}
            onClose={onClose1}
            data-analytics-parent="blogs_widget_modal"
            dataParentId="blogs_widget_modal"
        >
            <div className={styles.head}>
                <h2 className={styles.headTitle}>Latest Blogs</h2>
                {access && (
                    <Button
                        color="orange"
                        onClick={blogsAdd.open}
                        data-analytics-click="add_website_blog_expanded_button"
                    >
                        <PlusIcon />
                        <span>Add Post</span>
                    </Button>
                )}
            </div>
            <ul className={clsx(styles.blogs, 'orange-scrollbar')}>
                {blogs.map((blog) => (
                    <BlogsPopupItem
                        blog={blog}
                        key={blog.id}
                        access={access}
                        fetchData={fetchData}
                    />
                ))}
            </ul>
            <PopupBox active={blogsAdd.active} onClose={blogsAdd.close}>
                <BlogsAdd onClose={onClose1} fetchData={fetchData} onClose1={blogsAdd.close} />
            </PopupBox>
        </Popup>
    );
};

export default BlogsPopup;
