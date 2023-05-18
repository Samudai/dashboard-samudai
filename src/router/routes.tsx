import React from 'react';
import { Navigate } from 'react-router-dom';
import { redirectRoutes } from './routes/redirects';
import { settingRoutes } from './routes/settings';
import { IRoute } from './types';

require('dotenv').config();

const router: IRoute[] = [
    {
        path: '/login',
        component: React.lazy(() => import('pages/Login/Login')),
        sidebar: false,
        access: ['authorization'],
        meta: {
            name: 'Login'
        },
    },
    {
        path: '/dashboard/:id',
        component: React.lazy(() => import('components/Loader/Loader')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Dashboard Loader'
        },
    },
    {
        path: '/:daoid/dashboard/:id',
        component: React.lazy(() => import('pages/Dashboard/Dashboard')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Dashboard'
        },
    },
    {
        path: '/jobs/:role',
        component: React.lazy(() => import('pages/jobs')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Jobs'
        },
        children: [],
    },
    {
        path: '/:memberid/profile',
        component: React.lazy(() => import('pages/profile')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Contributor Profile'
        },
    },

    {
        path: '/:memberid/profile/:type', // TODO: Add data triggers page level
        component: React.lazy(() => import('pages/profile')),
        sidebar: true,
        access: [],
        meta: {
            name: ''
        },
    },
    {
        path: '/:daoid/payments',
        component: React.lazy(() => import('pages/payments')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Payments'
        },
    },
    {
        path: '/:daoid/projects',
        component: React.lazy(() => import('pages/new-projects')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Projects'
        },
    },
    // {
    //     path: '/:daoid/projects',
    //     component: React.lazy(() => import('pages/projects')),
    //     sidebar: true,
    //     access: [],
    // meta: {
    //     name: ''
    // },
    // },
    // {
    //     path: '/projects/:daoid/:id',
    //     component: React.lazy(() => import('pages/projects/[id]')),
    //     sidebar: true,
    //     access: [],
    // meta: {
    //     name: ''
    // },
    // },
    {
        path: "/:daoid/projects/:projectId/board", //TODO: To figure out how to pass project id
        component: React.lazy(() => import('pages/new-projects/[id]')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Project Board'
        },
    },
    // {
    //     path: '/:daoid/projects/:id/old-board',
    //     component: React.lazy(() => import('pages/projects/[id]/board')),
    //     sidebar: true,
    //     access: [],
    // meta: {
    //     name: ''
    // },
    // },
    {
        path: '/:daoid/projects/:projectId/investmentboard',
        component: React.lazy(() => import('pages/new-projects/[id]/investmentBoard')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Investment Board'
        },
    },
    {
        path: '/signup',
        component: React.lazy(() => import('pages/sign-up/SignUp')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Sign up'
        },
    },
    {
        path: '/adddao',
        component: React.lazy(() => import('pages/AddDao/AddDao')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Add Dao'
        },
    },
    // {
    //     path: '/:daoid/discussions',
    //     component: React.lazy(() => import('pages/discussions')),
    //     sidebar: true,
    //     access: [],
    // meta: {
    //     name: ''
    // },
    //     children: [
    //         {
    //             path: '',
    //             component: React.lazy(() => import('components/@pages/dicussions/view/DiscussionsIndex')),
    //         },
    //         {
    //             path: ':id',
    //             component: React.lazy(() => import('components/@pages/dicussions/view/DiscussionsChat')),
    //         },
    //     ]
    // },
    {
        path: '/:daoid/forum',
        component: React.lazy(() => import('pages/forum')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Forums'
        },
    },
    {
        path: '/:daoid/forum/:discussionId',
        component: React.lazy(() => import('pages/forum/buzzing')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Forum Details'
        },
    },
    {
        path: ':memberid/connections', //TODO: check if these are working properly on page level, coz Contributor Profile > Connections
        component: React.lazy(() => import('pages/connections')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Member Connections'
        },
        children: [],
    },
    {
        path: '/messages/*',
        component: React.lazy(() => import('pages/messages')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Messages'
        },
        children: [
            {
                path: '',
                component: React.lazy(() => import('components/@pages/messages/elements/Personal')),
                meta: {
                    name: 'Personal Messages',
                },
            },
            {
                path: 'clans',
                component: React.lazy(() => import('components/@pages/messages/elements/Clans')),
                meta: {
                    name: 'Clan Messages',
                },
            },
            {
                path: 'collaboration',
                component: React.lazy(() => import('components/@pages/messages/elements/Collaboration')),
                    meta: {
                        name: 'Collaboration Messages',
                    },
            },
            // {
            //   path: '*',
            //   component: () => <Navigate to="" />,
            // meta: {
            //     name: '',
            // },
            // },
        ],
    },
    {
        path: '/:daoid/discovery/:role',
        component: React.lazy(() => import('pages/discovery')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Discovery'
        },
        children: [],
    },
    {
        path: '/:daoid/notifications/*',
        component: React.lazy(() => import('pages/notifications')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Notification Centre'
        },
        children: [
            {
                path: '',
                component: React.lazy(
                    () => import('components/@pages/notification/subpages/Payments')
                ),
                meta: {
                    name: 'Payment Notifications',
                },
            },
            {
                path: 'general',
                component: React.lazy(
                    () => import('components/@pages/notification/subpages/Reviews')
                ),
                meta: {
                    name: 'General Notifications',
                },
            },
            {
                path: 'messages',
                component: React.lazy(
                    () => import('components/@pages/notification/subpages/Messages')
                ),
                meta: {
                    name: 'Messages Notifications',
                },
            },
            {
                path: '*',
                component: () => <Navigate to="" />,
                meta: {
                    name: '',
                },
            },
        ],
    },
    {
        path: '/rewards',
        component: React.lazy(() => import('pages/rewards')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Rewards Page'
        },
    },
    {
        path: '/:daoid/team',
        component: React.lazy(() => import('pages/team')),
        sidebar: true,
        access: [],
        meta: {
            name: 'Team Page'
        },
    },
    // {
    //   path: '/:formid/form',
    //   component: React.lazy(() => import('pages/pipeline-form')),
    //   sidebar: false,
    //   access: [],
    // meta: {
    //     name: ''
    // },
    // },
    {
        path: '/onboarding',
        component: React.lazy(() => import('pages/onboarding')),
        sidebar: false,
        access: [],
        meta: {
            name: 'Onboarding'
        },
        children: [],
    },
];
router.push({
    path: '/feed',
    component: React.lazy(() => import('pages/feed')),
    sidebar: true,
    access: [],
    meta: {
        name: 'Feed'
    },
});
router.push(...settingRoutes, ...redirectRoutes);

enum routes {
    login = '/login',
    projectsTotal = '/projects',
    project = '/projects/:id',
    projectsBoard = '/projects/:id/board',
    investmentBoard = '/projects/:iid/investmentboard',
    dashboard = '/dashboard/:id',
    profile = '/:memberid/profile',
    jobs = '/jobs',
    rewards = '/rewards',
    team = '/team',
    signUp = '/signup',
    addDao = '/adddao',
    payments = '/payments',
    dicussions = '/forum',
    connections = '/connections',
    messages = '/messages',
    notifications = '/notifications',
    discovery = '/discovery',
}

export { router };

export default routes;
