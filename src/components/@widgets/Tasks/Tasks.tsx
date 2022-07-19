import { selectUserTasks } from 'store/features/user/userSlice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import Button from 'ui/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TasksItem from './TasksItem';
import './Tasks.scss';

const Tasks: React.FC = () => {
  const tasks = useTypedSelector(selectUserTasks);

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
