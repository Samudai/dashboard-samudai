import clsx from 'clsx';
import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import * as SocialIcons from 'ui/SVG/socials';
import SocialsItem from './SocialsItem';
import './Socials.scss';

interface SocialsProps {
  className?: string;
}

const Socials: React.FC<SocialsProps> = ({ className }) => {
  const user = useTypedSelector(selectUserData);
  
  return user ? (
    <div className={clsx('socials', className)}>
      <ul className="socials__list">
        <SocialsItem
          className="icon-discord"
          href={user.socials.discord}
          icon={<SocialIcons.Discord />}
        />
        <SocialsItem
          className="icon-linkedin"
          href={user.socials.linkedIn}
          icon={<SocialIcons.LinkedIn />}
        />
        <SocialsItem
          className="icon-github"
          href={user.socials.github}
          icon={<SocialIcons.Github />}
        />
        <SocialsItem
          className="icon-behance"
          href={user.socials.behance}
          icon={<SocialIcons.Behance />}
        />
        <SocialsItem
          className="icon-dribbble"
          href={user.socials.dribbble}
          icon={<SocialIcons.Dribbble />}
        />
      </ul>
    </div>
  ) : null;
};
export default Socials;
