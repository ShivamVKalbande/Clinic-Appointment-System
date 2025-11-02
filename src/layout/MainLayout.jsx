// import React from 'react';
// import { Outlet } from 'react-router-dom';
// import Sidebar from '../components/Sidebar';
// import Header from '../components/Header';
// import '../App.css';

// const MainLayout = () => {
//   return (
//     <div className="app-container">
//       <Sidebar />
//       <div className="main-content">
//         <Header />
//         <div className="page-container">
//           <Outlet />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MainLayout;

import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const MainLayout = () => {
  return (
    <div className="d-flex">
      <Sidebar />
      <div
        className="flex-grow-1"
        style={{ marginLeft: "250px", padding: "20px" }}
      >
        <Header />

        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
