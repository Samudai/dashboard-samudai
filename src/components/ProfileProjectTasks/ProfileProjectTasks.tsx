import { useState } from 'react';
import clsx from 'clsx';
import { IProject } from 'types/Project';
import Board from 'components/Board/Board';
import Button from 'ui/Button/Button';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import Select from 'ui/Select/Select';
import './ProfileProjectTasks.scss';

interface ProfileProjectTasksProps {
  project: IProject;
}

type CalendarVariant = {
  type: 'kanban' | 'calendar';
  icon: JSX.Element;
};

const calendarVariants: CalendarVariant[] = [
  {
    type: 'kanban',
    icon: <CalendarIcon />,
  },
  {
    type: 'calendar',
    icon: <PenIcon />,
  },
];

const ProfileProjectTasks: React.FC<ProfileProjectTasksProps> = ({ project }) => {
  const [variant, setVariant] = useState<CalendarVariant>(calendarVariants[0]);

  const handleClickType = (item: CalendarVariant) => {
    if (item.type !== variant.type) {
      setVariant(item);
    }
  };

  return (
    <div className="project-tasks">
      <div className="project-tasks-board">
        <RouteHeader title="Project Tasks" className="project-tasks-board__header">
          <Select className="project-tasks-board__select" closeClickItem closeClickOuside>
            <Select.Button className="project-tasks-board__select-btn" arrow>
              <div className="project-tasks-board__select-item">{variant.icon}</div>
            </Select.Button>
            <Select.List className="project-tasks-board__select-list">
              {calendarVariants.map((item) => (
                <Select.Item
                  key={item.type}
                  disabled={item.type === variant.type}
                  onClick={() => handleClickType(item)}
                >
                  <div className="project-tasks-board__select-item">{item.icon}</div>
                </Select.Item>
              ))}
            </Select.List>
          </Select>
          <Button className="project-tasks-board__new">
            <PlusIcon />
            <span>New Task</span>
          </Button>
        </RouteHeader>
        <Board project={project} />
      </div>
    </div>
  );
};

export default ProfileProjectTasks;
