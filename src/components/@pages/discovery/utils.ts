import { DiscoveryUser } from 'types/Discovery';
import { ISkill, UserRating } from 'types/User';

export type DiscoverySortType = {
  type: keyof DiscoveryUser;
  name: string;
  sign: number;
};

export type DiscoveryTeamSize = {
  name: string;
  min: number;
  max?: number;
}

export type DiscoveryFilterType = {
  opportunity: boolean;
  rating: UserRating[];
  skills: ISkill[];
  bounty: {
    min: number;
    max: number;
  }
  teamSize: DiscoveryTeamSize[];
  isAll: boolean;
};

export function getSortList(isDao: boolean): DiscoverySortType[] {
  if (isDao) {
    return [
      { type: 'team_size', name: 'Team Size', sign: 1 },
      { type: 'team_size', name: 'Team Size (DESC)', sign: -1 },
      { type: 'open_bounties', name: 'Open Bounties', sign: 1 },
      { type: 'open_bounties', name: 'Open Bounties (DESC)', sign: -1 },
      { type: 'projects_count', name: 'Ongoing Projects', sign: 1 },
      { type: 'projects_count', name: 'Ongoing Projects (DESC)', sign: -1 },
    ];
  }
  return [
    { type: 'bounty_earned', name: 'Bounty Earned', sign: 1 },
    { type: 'bounty_earned', name: 'Bounty Earned (DESC)', sign: -1 },
    { type: 'projects_count', name: 'Ongoing Projecs', sign: 1 },
    { type: 'projects_count', name: 'Ongoing Projecs (DESC)', sign: -1 },
  ];
}

export const filterTeamSizes: DiscoveryTeamSize[] = [
  { name: '5-10', min: 5, max: 10 },
  { name: '10-50', min: 10, max: 50 },
  { name: '50-100', min: 50, max: 100 },
  { name: '100+', min: 100 }
];

export const getDefaultDiscoveryFilter = () => ({
  isAll: true,
  bounty: {
    min: 1,
    max: 9999999999
  },
  opportunity: false,
  rating: [],
  skills: [],
  teamSize: []
});

export const filterValues = (items: DiscoveryUser[], filter: DiscoveryFilterType) => {
  if(filter.isAll) {
    return items;
  }
  let result: DiscoveryUser[] = [];

  
  for(let item of items) {
    let { bounty_earned, team_size, user } = item;

    if(bounty_earned < filter.bounty.min || bounty_earned > filter.bounty.max) {
      continue;
    }

    if(filter.teamSize.length > 0) {
      let inRange = false;

      for(let { min, max } of filter.teamSize) {
        if(team_size >= min && team_size <= (max || 99999999999999)) {
          inRange = true;
        }
      }

      if(!inRange) continue;
    }

    // if(!user.skills.some(skill => filter.skills.find(s => s.id === skill.id))) {
    //   continue;
    // }

    // if(!filter.rating.includes(user.rating)) {
    //   continue;
    // }

    result.push(item);
  }

  return result;
}