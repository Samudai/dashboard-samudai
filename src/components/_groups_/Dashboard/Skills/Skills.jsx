import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import { techIcons, skillIcons } from './icons';
import PlusIcon from '@ui/SVG/PlusIcon';
import PenIcon from '@ui/SVG/PenIcon';
import Block from '@components/Block/Block';
import './Skills.scss';

const getIcon = (name) => {
  for (let { type, icon } of skillIcons) {
    if (name.toLowerCase().includes(type.toLowerCase())) {
      return icon;
    }
  }
};

const Skills = (props) => {
  const { data: user } = useSelector(getUserState);

  return (
    <Block className="dashboard-skills">
      <Block.Header>
        <Block.Title>Skills / Tech Stack</Block.Title>
        <button className="dashboard-skills__edit">
          <PenIcon />
        </button>
      </Block.Header>
      <Block.Scrollable className="dashboard-skills__tech" component="ul">
        {user.stack.tech.map((skill, id) => {
          const Icon = techIcons[id % techIcons.length];
          return (
            <li className="dashboard-skills__tech-item" key={skill}>
              <Icon />
              <span>{skill}</span>
            </li>
          );
        })}
        <li className="dashboard-skills__tech-item dashboard-skills__tech-item_add">
          <button className="dashboard-skills__teck-btn">
            <PlusIcon />
            <span>Add tech stack</span>
          </button>
        </li>
      </Block.Scrollable>
      <Block.Scrollable className="dashboard-skills__skills" component="ul">
        {user.stack.skills.map((skill) => {
          const Icon = getIcon(skill);
          if (!Icon) return null;
          return (
            <li className="dashboard-skills__skills-item" key={skill}>
              <Icon />
            </li>
          );
        })}
      </Block.Scrollable>
    </Block>
  );
};

export default Skills;
