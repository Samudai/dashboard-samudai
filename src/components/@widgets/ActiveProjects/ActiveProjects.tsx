import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import './ActiveProjects.scss';

const ActiveProjects: React.FC = () => {
  const data = useTypedSelector(selectUserData);

  return (
    <Block className="active-projects">
      <Block.Header>
        <Block.Title>Active Projects</Block.Title>
      </Block.Header>
      <Block.Scrollable className="active-projects__scrollable"></Block.Scrollable>
    </Block>
  );
};

export default ActiveProjects;
