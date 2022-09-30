import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import { useEffect, useState } from 'react';
import { selectActiveDao } from 'store/features/common/slice';
import { useLazyGetBlogQuery } from 'store/services/Dashboard/dashboard';
import { blogData } from 'store/services/Dashboard/model';
import '../../styles/Blogs.scss';
import BlogsItem from './BlogsItem';
import BlogsPopup from '../../popups/Blogs/BlogsPopup';
import BlogsSkeleton from './BlogsSkeleton';

const Blogs: React.FC = (props = {}) => {
  const blogsPopup = usePopup();
  const activeDAO = useTypedSelector(selectActiveDao);
  const [getBlogs] = useLazyGetBlogQuery();
  const [data, setData] = useState<blogData[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = () => {
    setLoading(true);
    getBlogs(activeDAO)
      .unwrap()
      .then((res) => {
        console.log(res.data);
        setData(res?.data || []);
        setLoading(false);
        console.log(res);
      });
  };

  useEffect(() => {
    fetchData();
  }, [activeDAO]);

  return (
    <Block {...props} className="blogs">
      <Block.Header className="blogs__header">
        <Block.Title>Websites / Blogs</Block.Title>
        <Block.Link onClick={blogsPopup.open} />
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="blogs__list"
          component="ul"
          loading={loading}
          skeleton={<BlogsSkeleton />}
        >
          {data.map((item) => (
            <BlogsItem key={item.id} item={item} />
          ))}
        </Skeleton>
      </Block.Scrollable>
      <PopupBox active={blogsPopup.active} onClose={blogsPopup.close}>
        <BlogsPopup blogs={data} fetchData={fetchData} onClose1={blogsPopup.close} />
      </PopupBox>
    </Block>
  );
};

export default Blogs;
