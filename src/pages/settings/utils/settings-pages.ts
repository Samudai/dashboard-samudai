export const getSettingsPages = (daoid?: string) => ({
  Profile: '/' + daoid + '/settings/dao',
  'Access Managment': '/' + daoid + '/settings/dao/access-managment',
  'Token Gating': '/' + daoid + '/settings/dao/token-gating',
  Payments: '/' + daoid + '/payments/',
  Integrations: '/' + daoid + '/settings/dao/integrations',
  Departments: '/' + daoid + '/settings/dao/departments',
});
