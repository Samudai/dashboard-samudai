import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import BlogsPopup from '../../popups/Blogs/BlogsPopup';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { mockup_blogs } from 'root/mockup/blogs';
import { selectAccess, selectAccessList, selectActiveDao } from 'store/features/common/slice';
import { useLazyGetBlogQuery } from 'store/services/Dashboard/dashboard';
import { blogData } from 'store/services/Dashboard/model';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import styles from 'components/@pages/dashboard/styles/Reviews.module.scss';
import BlogsAdd from 'components/@popups/BlogsAdd/BlogsAdd';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import { IBlog } from 'utils/types/Blogs';
import BlogsItem from './BlogsItem';
import BlogsSkeleton from './BlogsSkeleton';
import '../../styles/Blogs.scss';
import Button from 'ui/@buttons/Button/Button';

const Blogs: React.FC = (props = {}) => {
    const blogsPopup = usePopup();
    const blogsAdd = usePopup();
    const { daoid } = useParams();
    const activeDAO = useTypedSelector(selectActiveDao);
    const [getBlogs] = useLazyGetBlogQuery();
    const [data, setData] = useState<blogData[]>([]);
    const [loading, setLoading] = useState(false);
    const access =
        useTypedSelector(selectAccessList)?.[daoid!] === AccessEnums.AccessType.MANAGE_DAO;

    const fetchData = () => {
        setLoading(true);
        getBlogs(daoid!, true)
            .unwrap()
            .then((res) => {
                setData(res?.data || []);
                setLoading(false);
            })
            .catch((err) => console.error(err));
    };

    useEffect(() => {
        (!!daoid || !!activeDAO) && fetchData();
    }, [daoid, activeDAO]);

    return (
        <Block {...props} className="blogs">
            <Block.Header className="blogs__header">
                <Block.Title>Websites / Blogs</Block.Title>
                <Block.Link onClick={blogsPopup.open} />
            </Block.Header>
            {/* <div className="blogs-empty">
                <ul className="blogs-empty__list">
                    <li className="blogs-empty__item">
                        <div className="blogs-empty__data">
                            <img 
                                src="/img/blog.svg" 
                                alt="blogs" 
                                className="blogs-empty__img" 
                            />

                            <p className="blogs-empty__text">
                                Connect your Mirror or Medium!
                            </p>

                            <Button
                                className='blogs-empty__linkBtn'
                                color="orange-outlined"
                            >
                                <span>Add a link</span>
                            </Button>
                        </div>
                    </li>
                    {[1, 2].map((index) => (
                        <li className="blogs-empty__item" key={index}>
                            <div className="blogs-empty__content">
                                <span className="blogs-empty__bigBlock" />
                                <span className="blogs-empty__blockTitle" />
                                <span className="blogs-empty__blockText" />
                            </div>
                        </li>
                    ))}
                </ul>
            </div> */}
            {data.length > 0 && (
                <Block.Scrollable>
                    <div className="blogs__wrapper">
                        <Skeleton
                            className="blogs__list"
                            component="ul"
                            loading={loading}
                            skeleton={<BlogsSkeleton />}
                        >
                            {data?.slice(0, 3).map((item) => (
                                <BlogsItem key={item.id} item={item} />
                            ))}
                        </Skeleton>
                    </div>
                </Block.Scrollable>
            )}
            {data.length === 0 && access && (
                <button className={styles.reviewsPreviewBtn} onClick={blogsAdd.open}>
                    <span>Create a Blog</span>
                </button>
            )}
            {data.length === 0 && !access && (
                <div
                    className="transactions__header"
                    style={{
                        marginTop: '20px',
                        color: '#fdc087',
                        padding: '70px 0',
                        textAlign: 'center',
                    }}
                >
                    No Blogs Added
                </div>
            )}
            <PopupBox active={blogsPopup.active} onClose={blogsPopup.close}>
                <BlogsPopup blogs={data} fetchData={fetchData} onClose1={blogsPopup.close} />
            </PopupBox>
            <PopupBox active={blogsAdd.active} onClose={blogsAdd.close}>
                <BlogsAdd
                    onClose={blogsPopup.close}
                    fetchData={fetchData}
                    onClose1={blogsAdd.close}
                />
            </PopupBox>
        </Block>
    );
};

export default Blogs;
