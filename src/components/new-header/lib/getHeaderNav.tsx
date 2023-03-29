import SearchStatusIcon from 'ui/SVG/SearchStatusIcon';
import SidebarIcons from 'ui/SVG/sidebar';

export type HeaderNavItem = {
    name: string;
    icon: () => JSX.Element;
    sublinks: HeaderNavSubLink[];
};

export type HeaderNavSubLink = {
    type: 'link' | 'dashboard-dash' | 'jobs-applicants';
    name: string;
    getHref: (payload?: HeaderNavSubLinkPayload) => string;
};

export type HeaderNavSubLinkPayload = {
    daoId?: string;
    accountId?: string;
};

export const getHeaderNav = (): HeaderNavItem[] => [
    {
        name: 'Dashboard',
        icon: () => <SidebarIcons.Dashboard />,
        sublinks: [
            { type: 'dashboard-dash', name: 'Dashboard', getHref: (payload) => `/${payload?.daoId}/dashboard/1` },
            { type: 'link', name: 'Projects', getHref: (payload) => `/${payload?.daoId}/projects` },
            { type: 'link', name: 'Team', getHref: (payload) => `/${payload?.daoId}/team` },
            { type: 'link', name: 'Payments', getHref: (payload) => `/${payload?.daoId}/payments` },
            { type: 'link', name: 'Forum', getHref: (payload) => `/${payload?.daoId}/forum` },
        ],
    },
    {
        name: 'Discovery',
        icon: () => <SearchStatusIcon />,
        sublinks: [
            { type: 'link', name: 'DAO', getHref: (payload) => `/discovery/${payload?.daoId}/dao` },
            { type: 'link', name: 'Contributor', getHref: (payload) => `/discovery/${payload?.daoId}/contributor` },
        ],
    },
    {
        name: 'Jobs',
        icon: () => <SidebarIcons.Sms />,
        sublinks: [
            { type: 'link', name: 'Project', getHref: () => '/jobs/projects' },
            { type: 'link', name: 'Task', getHref: () => '/jobs/task' },
            { type: 'link', name: 'Bounty', getHref: () => '/jobs/bounty' },
            { type: 'jobs-applicants', name: 'Applicants', getHref: () => '/jobs/applicants' },
        ],
    },
];
