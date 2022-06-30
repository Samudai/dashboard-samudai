import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getBlogsState } from '@/store/widgetFeatures/selectors';
import { clearBlogsData } from '@/store/widgetFeatures/blogs/blogsSlice';
import { fetchBlogs } from '@/store/widgetFeatures/blogs/blogsAsync';
import Block from '@components/Block/Block';
import BlogsItem from './BlogsItem';
import './Blogs.scss';

const Blogs = (props = {}) => {
  const { data } = useSelector(getBlogsState);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchBlogs());
    return () => dispatch(clearBlogsData());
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
