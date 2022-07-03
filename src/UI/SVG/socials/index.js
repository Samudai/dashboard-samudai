import Twitter from './Twitter';
import Discord from './Discord';
import LinkedIn from './LinkedIn';
import Github from './Github';
import Behance from './Behance';
import Dribbble from './Dribbble';

export const socialTypes = {
  twitter: "twitter",
  discord: "discord",
  linkedIn: "linkedin",
  github: "github",
  behance: "behance",
  dribbble: "dribbble"
};

export const socialIcons = {
  [socialTypes.twitter]: Twitter,
  [socialTypes.discord]: Discord,
  [socialTypes.linkedIn]: LinkedIn,
  [socialTypes.github]: Github,
  [socialTypes.behance]: Behance,
  [socialTypes.dribbble]: Dribbble,
};