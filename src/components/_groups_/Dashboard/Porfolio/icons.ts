import SocialIcons from '@ui/SVG/socials';

interface IconsType {
  [key: string]: (props: React.SVGProps<SVGSVGElement>) => JSX.Element;
}

const icons: IconsType = {
  twitter: SocialIcons.Twitter,
  discord: SocialIcons.Discord,
  linkedin: SocialIcons.LinkedIn,
  github: SocialIcons.Github,
  behance: SocialIcons.Behance,
  dribbble: SocialIcons.Dribbble
};

export default icons;