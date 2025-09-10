import React from "react";
import Read from "../AdminComponents/Read";
import Create from "../AdminComponents/Create";
import Update from "../AdminComponents/Update";

const Dashboard = () => {

  return (
    <div>
      <Create/>
      <Update/>
      <Read/>
    </div>
  );
};

export default Dashboard;
