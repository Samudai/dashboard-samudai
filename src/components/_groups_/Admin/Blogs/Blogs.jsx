import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import BlogsItem from './BlogsItem';
import { $get } from '@/http/$axios';
import './Blogs.scss';

const Blogs = (props = {}) => {
  const [data, setData] = useState([]);

  const fetchBlogs = async () => {
    const {data} = await $get('./mockup/blogs.json');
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
