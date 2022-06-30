import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import BlogsItem from './BlogsItem';
import './Blogs.scss';
import axios from 'axios';

const Blogs = (props = {}) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('./mockup/blogs.json').then(({data}) => setData(data));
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
