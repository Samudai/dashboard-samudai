import React from 'react';
import { Navigate } from 'react-router-dom';
import { IRoute } from '../types';

export const settingRoutes: IRoute[] = [
  {
    path: '/:daoid/settings/*',
    access: [],
    sidebar: true,
    component: React.lazy(() => import('pages/settings/index')),
    children: [
      {
        path: 'dao/access-managment',
        component: React.lazy(() => import('pages/settings/access-managment')),
      },
      {
        path: 'dao/token-gating',
        component: React.lazy(() => import('pages/settings/token-gating')),
      },
      {
        path: 'dao/integrations',
        component: React.lazy(() => import('pages/settings/integrations')),
      },
      {
        path: 'dao/departments',
        component: React.lazy(() => import('pages/settings/departments')),
      },
      {
        path: '*',
        component: () => <Navigate to="dao/access-managment" />,
      },
    ],
  },
];
