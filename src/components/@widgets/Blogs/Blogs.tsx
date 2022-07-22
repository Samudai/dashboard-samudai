import { useEffect, useState } from 'react';
import BlogsSkeleton from './elements/BlogsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import { Block, SkeletonContainer } from 'components';
import BlogsItem from './BlogsItem';
import './Blogs.scss';

const Blogs: React.FC = (props = {}) => {
  const [data, setData] = useState([]);
  const [fetchData, loading] = useRequest(async function () {
    await new Promise((res) => {});
    const { data } = await axios.get('/mockup/blogs.json');
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block {...props} className="blogs">
      <Block.Header className="blogs__header">
        <Block.Title>Websites / Blogs</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <SkeletonContainer
          className="blogs__list"
          component="ul"
          loading={loading}
          skeleton={<BlogsSkeleton />}
        >
          {data.map(BlogsItem)}
        </SkeletonContainer>
      </Block.Scrollable>
    </Block>
  );
};

export default Blogs;
