import { editProfileToggle } from 'store/features/popup/slice';
import { selectUserData } from 'store/features/user/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import UserSkill from 'ui/UserSkill/UserSkill';
import '../styles/Skills.scss';

const tools = [
  '/img/skills/illustrator.svg',
  '/img/skills/sketch.svg',
  '/img/skills/figma.svg',
  '/img/skills/photoshop.svg',
  '/img/skills/adobeXd.svg',
];

interface IProps {
  skills?: string[];
}

const Skills: React.FC<IProps> = ({ skills }) => {
  const dispatch = useTypedDispatch();
  // const data = useTypedSelector(selectUserData);

  const handleEdit = () => {
    dispatch(editProfileToggle(true));
  };

  return (
    <Block className="dashboard-skills">
      <Block.Header>
        <Block.Title>Skills / Tech Stack</Block.Title>
        {/* <button className="dashboard-skills__edit" onClick={handleEdit}>
          <PenIcon />
        </button> */}
      </Block.Header>
      <Block.Scrollable className="dashboard-skills__list">
        {/* {skills?.map((skill) => (
          <UserSkill
            className="dashboard-skills__list-item"
            key={skill}
            skill={{
              name: skill,
              id: 1,
              icon: '',
            }}
          />
        ))} */}
        <div className="dashboard-skills__list-item dashboard-skills__list-item_add">
          <button className="dashboard-skills__teck-btn">
            <PlusIcon />
            <span>Add tech stack</span>
          </button>
        </div>
      </Block.Scrollable>
      {/* <Block.Scrollable className="dashboard-skills__tools">
        <ul className="dashboard-skills__tools-list">
          {tools.map((tool, id) => (
            <li className="dashboard-skills__tools-item" key={id}>
              <img src={tool} alt="tool" />
            </li>
          ))}
        </ul>
      </Block.Scrollable> */}
    </Block>
  );
};

export default Skills;
