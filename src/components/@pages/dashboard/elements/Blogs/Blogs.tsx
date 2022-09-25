import { useEffect, useState } from 'react';
import BlogsPopup from '../../popups/Blogs/BlogsPopup';
import { IBlog } from 'utils/types/Blogs';
import { mockup_blogs } from 'root/mockup/blogs';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import BlogsItem from './BlogsItem';
import BlogsSkeleton from './BlogsSkeleton';
import '../../styles/Blogs.scss';

const Blogs: React.FC = (props = {}) => {
  const blogsPopup = usePopup();
  const [data, setData] = useState<IBlog[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    setData(mockup_blogs);
  });

  useEffect(() => {
    fetchData();
  }, []);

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
        <BlogsPopup />
      </PopupBox>
    </Block>
  );
};

export default Blogs;
