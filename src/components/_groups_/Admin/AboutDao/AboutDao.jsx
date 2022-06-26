import React from 'react';
import Block from '@components/Block/Block';
import cn from 'classnames';
import './AboutDao.scss';

const AboutDao = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("about-dao", className)}>
      <Block.Header>
        <Block.Title>About DAO</Block.Title>
      </Block.Header>
      <Block.Scrollable className="about-dao__content">
        <p className="about-dao__text">
          I live in any area that drives experience — whether it’s initial exploration, critically refining user flows
          and functionality, or polishing the visuals. I help businesses develop their product and iterate quickly to
          deliver meaningful, successful results.
        </p>
      </Block.Scrollable>
    </Block>
  );
};

export default AboutDao;
