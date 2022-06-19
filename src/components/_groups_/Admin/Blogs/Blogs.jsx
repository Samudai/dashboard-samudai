import React from 'react';
import './Blogs.scss';
import Block from '@components/Block/Block';
import blogsData from '@/mockup/blogs/blogs.js';
import BlogsItem from './BlogsItem';

const Blogs = (props) => {
  return (
    <Block className="blogs">
      <Block.Header className="blogs__header">
        <Block.Title>Websites / Blogs</Block.Title>
        <Block.Detail></Block.Detail>
      </Block.Header>
      <Block.Scrollable component="ul" className="blogs__list">
        {blogsData.map(BlogsItem)}
      </Block.Scrollable>
    </Block>
  );
}

export default Blogs;