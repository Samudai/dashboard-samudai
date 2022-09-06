import { IUser } from 'types/User';
import { IUser as ITempUser } from 'root/@types/Project';

export const mockup_users: ITempUser[] = [
  {
    id: "1",
    avatar: "/mockup/img/user-1.png",
    name: "Phyllis Hall"
  },
  {
    id: "2",
    avatar: "/mockup/img/user-2.png",
    name: "Phylp Mitchel"
  },
  {
    id: "3",
    avatar: "/mockup/img/user-3.png",
    name: "Alena Williams"
  },
  {
    id: "4",
    avatar: "/mockup/img/user-4.png",
    name: "Rebecca Crouze"
  },
  {
    id: "5",
    avatar: "/mockup/img/user-5.png",
    name: "John Browe"
  },
];

export const mockup_authUser: IUser = {
  id: '0',
  first_name: 'Alex',
  last_name: 'Alorem',
  location: 'San Francisco, California',
  avatar: '/mockup/img/header-avatar.png',
  rating: 'A+',
  education: 'Stanford University',
  languages: ['English', 'Spanish'],
  about:
    'I live in any area that drives experience — whether it’s initial exploration, critically refining user flows and functionality, or polishing the visuals. I help businesses develop their product and iterate quickly to deliver meaningful, successful results.',
  private: false,
  open_for_jobs: true,
  balance: {
    btc: 0.58966452,
  },
  socials: {
    discord: null,
    linkedIn: null,
    github: null,
    behance: '/#behance',
    dribbble: '/#dribbble',
  },
  skills: [
    { id: 1, name: 'Product Design', icon: '/img/skills/product.svg' },
    { id: 2, name: 'Design systems', icon: '/img/skills/systems.svg' },
    { id: 3, name: 'UI Design', icon: '/img/skills/ui.svg' },
    { id: 4, name: 'User Flow', icon: '/img/skills/user_flow.svg' },
    { id: 5, name: 'User Research', icon: '/img/skills/user_research.svg' },
  ],
  updated_at: '2022-05-12',
  created_at: '2022-05-12',
};
