import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import Block from '@components/Block/Block';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import './Tasks.scss';
import TasksItem from './TasksItem';

const Tasks = (props) => {
  const { tasks } = useSelector(getUserState);

  return (
    <Block className="tasks">
      <Block.Header>
        <Block.Title>Active Tasks</Block.Title>
        <Button className="tasks__btn-new">
          <PlusIcon />
          <span>New task</span>
        </Button>
      </Block.Header>
      <Block.Scrollable className="tasks__list" component="ul">
        {tasks.map((task) => (
          <TasksItem {...task} key={task.createdAt} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default Tasks;
