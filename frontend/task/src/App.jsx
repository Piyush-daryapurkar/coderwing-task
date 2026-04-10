import React from "react";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";

function App() {
  return (
    <>
      <h1>Employee Management System</h1>
      <AddEmployee />
      <EmployeeList />
    </>
  );
}

export default App;