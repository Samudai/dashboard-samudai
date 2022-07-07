import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import PlusIcon from '@ui/SVG/PlusIcon';
import PenIcon from '@ui/SVG/PenIcon';
import Block from '@components/Block/Block';
import './Skills.scss';

const Skills = (props) => {
  const { stack } = useSelector(getUserState);

  return (
    <Block className="dashboard-skills">
      <Block.Header>
        <Block.Title>Skills / Tech Stack</Block.Title>
        <button className="dashboard-skills__edit">
          <PenIcon />
        </button>
      </Block.Header>
      <Block.Scrollable className="dashboard-skills__tech" component="ul">
        {stack.tech.map((tech) => (
          <li className="dashboard-skills__tech-item" key={tech.id}>
            <img src={tech.icon} alt="icon" />
            <span>{tech.name}</span>
          </li>
        ))}
        <li className="dashboard-skills__tech-item dashboard-skills__tech-item_add">
          <button className="dashboard-skills__teck-btn">
            <PlusIcon />
            <span>Add tech stack</span>
          </button>
        </li>
      </Block.Scrollable>
      <Block.Scrollable className="dashboard-skills__skills" component="ul">
        {stack.skills.map((skill) => (
          <li className="dashboard-skills__skills-item" key={skill.id}>
            <img src={skill.icon} alt="icon" />
          </li>
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default Skills;
