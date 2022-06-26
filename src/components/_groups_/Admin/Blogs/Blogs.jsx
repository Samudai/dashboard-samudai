import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import blogsData from '@/mockup/blogs/blogs.js';
import BlogsItem from './BlogsItem';
import './Blogs.scss';

const Blogs = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("blogs", className)}>
      <Block.Header className="blogs__header">
        <Block.Title>Websites / Blogs</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="blogs__list">
        {blogsData.map(BlogsItem)}
      </Block.Scrollable>
    </Block>
  );
}

export default Blogs;