import { useEffect, useState } from 'react';
import axios from 'axios';
import Block from '@components/Block/Block';
import BlogsItem from './BlogsItem';
import './Blogs.scss';

const Blogs: React.FC = (props = {}) => {
  const [data, setData] = useState([]);

  const fetchBlogs = async () => {
    const { data } = await axios.get('/mockup/blogs.json');
    setData(data);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <Block {...props} className="blogs">
      <Block.Header className="blogs__header">
        <Block.Title>Websites / Blogs</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="blogs__list">
        {data.map(BlogsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Blogs;
