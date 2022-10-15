import React from 'react';
import { IRoute } from '../types';

export const settingRoutes: IRoute[] = [
  {
    path: '/settings/:daoid/access-managment',
    component: React.lazy(() => import('pages/settings/access-managment')),
    sidebar: true,
    access: [],
  },
  {
    path: '/settings/:daoid/token-gating',
    component: React.lazy(() => import('pages/settings/token-gating')),
    sidebar: true,
    access: [],
  },
  {
    path: '/settings/:daoid/integrations',
    component: React.lazy(() => import('pages/settings/integrations')),
    sidebar: true,
    access: [],
  },
];
