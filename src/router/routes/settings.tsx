import React from 'react';
import { Navigate } from 'react-router-dom';
import SettingsPage from 'pages/settings';
import { IRoute } from '../types';

export const settingRoutes: IRoute[] = [
  {
    path: '/:daoid/settings/*',
    access: [],
    sidebar: true,
    component: () => <SettingsPage />,
    children: [
      {
        path: 'dao/profile',
        component: React.lazy(() => import('pages/settings/dao/profile')), 
      },
      {
        path: 'dao/access-managment',
        component: React.lazy(() => import('pages/settings/dao/access-managment')),
      },
      {
        path: 'dao/token-gating',
        component: React.lazy(() => import('pages/settings/dao/token-gating')),
      },
      {
        path: 'dao/integrations',
        component: React.lazy(() => import('pages/settings/dao/integrations')),
      },
      {
        path: 'dao/departments',
        component: React.lazy(() => import('pages/settings/dao/departments')),
      },
      {
        path: 'contributor',
        component: React.lazy(() => import('pages/settings/contributor/profile')),
      },
      {
        path: 'contributor/apps',
        component: React.lazy(() => import('pages/settings/contributor/connected-apps')),
      },
      {
        path: '*',
        component: () => <Navigate to="dao/access-managment" />,
      },
    ],
  },
];
