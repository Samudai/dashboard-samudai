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
    daoType?: 'Admin' | 'Contributor';
    exact?: boolean;
    getHref: (payload?: HeaderNavSubLinkPayload) => string;
};

export type HeaderNavSubLinkPayload = {
    daoId?: string;
    accountId?: string;
};

export const getProfileNav = (): HeaderNavItem => ({
    name: 'Account',
    icon: () => <SidebarIcons.Sms />,
    sublinks: [
        { type: 'link', name: 'Profile', getHref: (payload) => `/${payload?.accountId}/profile`},
        { type: 'link', name: 'Projects', getHref: (payload) => `/${payload?.accountId}/profile/projects` },
        { type: 'link', name: 'Connections', getHref: (payload) => `/${payload?.accountId}/connections` },
    ],
})

export const getHeaderNav = (): HeaderNavItem[] => [
    {
        name: 'Workspace',
        icon: () => <SidebarIcons.Dashboard />,
        sublinks: [
            {
                type: 'dashboard-dash',
                name: 'Dashboard',
                getHref: (payload) => `/${payload?.daoId}/dashboard/1`,
            },
            // {
            //     daoType: 'Contributor',
            //     type: 'link',
            //     name: 'Profile',
            //     getHref: (payload) => `/${payload?.accountId}/profile`,
            //     exact: true
            // },
            // {
            //     daoType: 'Contributor',
            //     type: 'link',
            //     name: 'Projects',
            //     getHref: (payload) => `/${payload?.accountId}/profile/projects`,
            // },
            // {
            //     daoType: 'Contributor',
            //     type: 'link',
            //     name: 'Clans',
            //     getHref: (payload) => `/${payload?.accountId}/profile/clans`,
            // },
            {
                type: 'link',
                name: 'Projects',
                getHref: (payload) => `/${payload?.daoId}/projects`,
            },
            {
                daoType: 'Admin',
                type: 'link',
                name: 'Team',
                getHref: (payload) => `/${payload?.daoId}/team`,
            },
            {
                daoType: 'Admin',
                type: 'link',
                name: 'Payments',
                getHref: (payload) => `/${payload?.daoId}/payments`,
            },
            {
                type: 'link',
                name: 'Forum',
                getHref: (payload) => `/${payload?.daoId}/forum`,
            },
        ],
    },
    {
        name: 'Discovery',
        icon: () => <SearchStatusIcon />,
        sublinks: [
            { type: 'link', name: 'DAO', getHref: (payload) => `/${payload?.daoId}/discovery/dao` },
            {
                type: 'link',
                name: 'Contributor',
                getHref: (payload) => `/${payload?.daoId}/discovery/contributor`,
            },
        ],
    },
    {
        name: 'Jobs',
        icon: () => <SidebarIcons.Sms />,
        sublinks: [
            { type: 'link', name: 'Task', getHref: () => '/jobs/tasks' },
            { type: 'link', name: 'Bounty', getHref: () => '/jobs/bounty' },
            { type: 'link', name: 'Applicants', getHref: () => '/jobs/applicants' },
            { type: 'link', name: 'Applied Job', getHref: () => '/jobs/applied' }
            // { type: 'link', name: 'Project', getHref: () => '/jobs/project' },
            // { type: 'link', name: 'Task', getHref: () => '/jobs/task' },
            // { type: 'link', name: 'Bounty', getHref: () => '/jobs/bounty' },
            // { type: 'jobs-applicants', name: 'Applicants', getHref: () => '/jobs/applicants' },
        ],
    },
];
