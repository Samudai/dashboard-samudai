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
    },
    {
        path: '/dashboard/:id',
        component: React.lazy(() => import('components/Loader/Loader')),
        sidebar: true,
        access: [],
    },
    {
        path: '/:daoid/dashboard/:id',
        component: React.lazy(() => import('pages/Dashboard/Dashboard')),
        sidebar: true,
        access: [],
    },
    {
        path: '/old-jobs/:role',
        component: React.lazy(() => import('pages/jobs')),
        sidebar: true,
        access: [],
        children: [],
    },
    {
        path: '/jobs/tasks',
        component: React.lazy(() => import('pages/new-jobs')),
        sidebar: true,
        access: [],
        children: []
    },
    {
        path: '/jobs/bounty',
        component: React.lazy(() => import('pages/new-jobs/bounty')),
        sidebar: true,
        access: [],
        children: []
    },
    {
        path: '/jobs/:jobType/archive',
        component: React.lazy(() => import('pages/new-jobs/archive')),
        sidebar: true,
        access: [],
        children: []
    },
    {
        path: '/jobs/applicants',
        component: React.lazy(() => import('pages/new-jobs/applicants')),
        sidebar: true,
        access: [],
        children: []
    },
    {
        path: '/jobs/applied',
        component: React.lazy(() => import('pages/new-jobs/applied')),
        sidebar: true,
        access: [],
        children: []
    },
    {
        path: '/jobs/applicants/:jobId/:jobType',
        component: React.lazy(() => import('pages/new-jobs/applicants/[jobId]')),
        sidebar: true,
        access: [],
        children: []
    },
    {
        path: '/:memberid/profile',
        component: React.lazy(() => import('pages/profile')),
        sidebar: true,
        access: [],
    },

    {
        path: '/:memberid/profile/:type',
        component: React.lazy(() => import('pages/profile')),
        sidebar: true,
        access: [],
    },
    {
        path: '/:daoid/payments',
        component: React.lazy(() => import('pages/payments')),
        sidebar: true,
        access: [],
    },
    {
        path: '/:daoid/projects',
        component: React.lazy(() => import('pages/new-projects')),
        sidebar: true,
        access: [],
    },
    // {
    //     path: '/:daoid/projects',
    //     component: React.lazy(() => import('pages/projects')),
    //     sidebar: true,
    //     access: [],
    // },
    // {
    //     path: '/projects/:daoid/:id',
    //     component: React.lazy(() => import('pages/projects/[id]')),
    //     sidebar: true,
    //     access: [],
    // },
    {
        path: "/:daoid/projects/:projectId/board",
        component: React.lazy(() => import('pages/new-projects/[id]')),
        sidebar: true,
        access: []
    },
    // {
    //     path: '/:daoid/projects/:id/old-board',
    //     component: React.lazy(() => import('pages/projects/[id]/board')),
    //     sidebar: true,
    //     access: [],
    // },
    {
        path: '/:daoid/projects/:projectId/investmentboard',
        component: React.lazy(() => import('pages/new-projects/[id]/investmentBoard')),
        sidebar: true,
        access: [],
    },
    {
        path: '/signup',
        component: React.lazy(() => import('pages/sign-up/SignUp')),
        sidebar: true,
        access: [],
    },
    {
        path: '/adddao',
        component: React.lazy(() => import('pages/AddDao/AddDao')),
        sidebar: true,
        access: [],
    },
    // {
    //     path: '/:daoid/discussions',
    //     component: React.lazy(() => import('pages/discussions')),
    //     sidebar: true,
    //     access: [],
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
    },
    {
        path: '/:daoid/forum/:discussionId',
        component: React.lazy(() => import('pages/forum/buzzing')),
        sidebar: true,
        access: [],
    },
    {
        path: ':memberid/connections',
        component: React.lazy(() => import('pages/connections')),
        sidebar: true,
        access: [],
        children: [],
    },
    {
        path: '/messages/*',
        component: React.lazy(() => import('pages/messages')),
        sidebar: true,
        access: [],
        children: [
            {
                path: '',
                component: React.lazy(() => import('components/@pages/messages/elements/Personal')),
            },
            {
                path: 'clans',
                component: React.lazy(() => import('components/@pages/messages/elements/Clans')),
            },
            {
                path: 'collaboration',
                component: React.lazy(
                    () => import('components/@pages/messages/elements/Collaboration')
                ),
            },
            // {
            //   path: '*',
            //   component: () => <Navigate to="" />,
            // },
        ],
    },
    {
        path: '/discovery/:role',
        component: React.lazy(() => import('pages/new-discovery')),
        sidebar: true,
        access: [],
        children: [],
    },
    // {
    //     path: '/:daoid/old-discovery/:role',
    //     component: React.lazy(() => import('pages/discovery')),
    //     sidebar: true,
    //     access: [],
    //     children: [],
    // },
    {
        path: '/:daoid/notifications/*',
        component: React.lazy(() => import('pages/notifications')),
        sidebar: true,
        access: [],
        children: [
            {
                path: '',
                component: React.lazy(
                    () => import('components/@pages/notification/subpages/Payments')
                ),
            },
            {
                path: 'general',
                component: React.lazy(
                    () => import('components/@pages/notification/subpages/Reviews')
                ),
            },
            {
                path: 'messages',
                component: React.lazy(
                    () => import('components/@pages/notification/subpages/Messages')
                ),
            },
            {
                path: '*',
                component: () => <Navigate to="" />,
            },
        ],
    },
    {
        path: '/rewards',
        component: React.lazy(() => import('pages/rewards')),
        sidebar: true,
        access: [],
    },
    {
        path: '/:daoid/team',
        component: React.lazy(() => import('pages/team')),
        sidebar: true,
        access: [],
    },
    // {
    //   path: '/:formid/form',
    //   component: React.lazy(() => import('pages/pipeline-form')),
    //   sidebar: false,
    //   access: [],
    // },
    {
        path: '/onboarding',
        component: React.lazy(() => import('pages/onboarding')),
        sidebar: false,
        access: [],
        children: [],
    },
];
router.push({
    path: '/feed',
    component: React.lazy(() => import('pages/feed')),
    sidebar: true,
    access: [],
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
