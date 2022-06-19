import React from 'react';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import './Admin.scss';
import Chart from '@components/_groups_/Admin/Chart/Chart';
import Calendar from '@components/_groups_/Admin/Calendar/Calendar';
import Proposals from '@components/_groups_/Admin/Proposals/Proposals';
import Blogs from '@components/_groups_/Admin/Blogs/Blogs';
import Projects from '@components/_groups_/Admin/Projects/Projects';

const Admin = ({}) => {
  return (
    <div className='p-admin'>
      <div className="container p-admin__container">
        <RouteHeader
          title="DAO1 Activity Dashboard"
        />
        <div className="p-admin__dashboard">
          <div className="p-admin__col p-admin__col_big">
            <Chart />
            <Calendar />
            <Proposals />
            <Blogs />
            <Projects />
            {/* <ContributorProfiles /> */}
          </div>
          <div className="p-admin__col p-admin__col_medium">
            {/* <AboutDao /> */}
            {/* <Reviews /> */}
            {/* <ExpectedEvents /> */}
            {/* <RecentActivity /> */}
            {/* <Twitter /> */}
            {/* <Mountly Plan /> */}
          </div>

          <div className="p-admin__col p-admin__col_medium">
            {/* <TotalBalance /> */}
            {/* <Tokens /> */}
          </div>
          <div className="p-admin__col p-admin__col_big">
            {/* <RecentTransactions /> */}
          </div>

          <div className="p-admin__col p-admin__col_big">
            {/* <Portfolio /> */}
            {/* <NotificationCenter /> */}
          </div>
          <div className="p-admin__col p-admin__col_medium">
            {/* <Discussion /> */}
          </div>
        </div>

        {/* <div className="p-admin__dashboard p-admin__dashboard_2">
        </div>
        
        <div className="p-admin__dashboard p-admin__dashboard_3">
        </div> */}
      </div>
    </div>
  );
}

export default Admin;