import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import StudentDetails from "./pages/StudentDetails";
const App = () => {
  return (
    <div>
      <Toaster />
      {/* <Navbar/> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/student/:id" element={<StudentDetails />} />
        <Route path="/student/edit/:id" element={<EditStudent />} />
      </Routes>
    </div>
  );
};

export default App;
