import React from "react";
import Activity from "./Activity/Activity";
import NewProject from "./NewProject/NewProject";

const RootPopups = () => {
  return (
    <React.Fragment>
      <Activity />
      <NewProject />
    </React.Fragment>
  );
}

export default RootPopups;