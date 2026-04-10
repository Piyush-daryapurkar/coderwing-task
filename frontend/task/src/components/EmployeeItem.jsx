import React from "react";
import { useDispatch } from "react-redux";
import { deleteEmployee } from "../features/employees/employeeSlice";

function EmployeeItem({ emp }) {
  const dispatch = useDispatch();

  return (
    <>
      <p>{emp.name} - {emp.position}</p>

      <button onClick={() => dispatch(deleteEmployee(emp.id))}>
        Delete
      </button>
    </>
  );
}

export default EmployeeItem;