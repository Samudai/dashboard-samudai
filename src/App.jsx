import React from 'react';
import Sidebar from '@components/Sidebar/Sidebar';

const App = ({}) => {
  return (
    <div className="app-container">
      <div className="app-sidebar">
        <Sidebar />
      </div>
      <div className="app-content" style={{height: "100vh", flexGrow: 1}}></div>
    </div>
  );
}

export default App;