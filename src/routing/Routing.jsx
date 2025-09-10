import React from "react";
import { Routes, Route } from "react-router-dom";
import Students from "../pages/Students";
import Dashboard from "../pages/Dashboard";
import Navbar from "../components/Navbar";

const Routing = () => {
  return (
    <Navbar>
      <Routes>
        <Route path="/">
          <Route index element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
            <Route path="*" element={<div>404 - Not Found</div>} />
        </Route>
      </Routes>
    </Navbar>
  );
};

export default Routing;
