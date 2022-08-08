import { useEffect, useState } from 'react';
import BlogsSkeleton from './partials/BlogsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import BlogsItem from './BlogsItem';
import './Blogs.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const Blogs: React.FC = (props = {}) => {
  const [data, setData] = useState([]);
  const [fetchData, loading] = useRequest(async function () {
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
        <Skeleton
          className="blogs__list"
          component="ul"
          loading={loading}
          skeleton={<BlogsSkeleton />}
        >
          {data.map(BlogsItem)}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Blogs;
