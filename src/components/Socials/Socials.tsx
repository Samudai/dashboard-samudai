import clsx from 'clsx';
import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import * as SocialIcons from 'ui/SVG/socials';
import SocialsItem from './SocialsItem';
import './Socials.scss';

interface SocialsProps {
  className?: string;
  social?: {
    type: string;
    url: string;
  }[];
}

const Socials: React.FC<SocialsProps> = ({ className, social }) => {
  // const user = useTypedSelector(selectUserData);
  const user: any = {};
  social?.forEach((val) => {
    user[val.type] = val.url;
  });

  return user ? (
    <div className={clsx('socials', className)}>
      <ul className="socials__list">
        <SocialsItem
          className="icon-discord"
          href={'true'}
          icon={<SocialIcons.Discord />}
        />
        {/* <SocialsItem
          className="icon-linkedin"
          href={user?.linkedIn}
          icon={<SocialIcons.LinkedIn />}
        />
        <SocialsItem
          className="icon-github"
          href={user?.github}
          icon={<SocialIcons.Github />}
        /> */}
        <SocialsItem
          className="icon-behance"
          href={user?.behance}
          icon={<SocialIcons.Behance />}
        />
        <SocialsItem
          className="icon-dribbble"
          href={user?.dribbble}
          icon={<SocialIcons.Dribbble />}
        />
        <SocialsItem
          className="icon-dribbble"
          href={user?.twitter}
          icon={<SocialIcons.Twitter />}
        />
      </ul>
    </div>
  ) : null;
};
export default Socials;
