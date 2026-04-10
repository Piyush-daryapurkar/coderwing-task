import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createEmployee } from "../features/employees/employeeSlice";

function AddEmployee() {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    age: "",
    salary: "",
    position: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createEmployee(form));

    setForm({
      name: "",
      age: "",
      salary: "",
      position: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} 
      placeholder="Name"
       onChange={handleChange} /> <br />


      <input name="age"
       value={form.age}
        placeholder="Age"
         onChange={handleChange} /> <br />


      <input name="salary"
       value={form.salary} 
       
       placeholder="Salary"
       
       onChange={handleChange} /> <br />

      <input name="position" 
      value={form.position} placeholder="Position" 
      onChange={handleChange} /> <br />
      
      <button>Add</button>
    </form>
  );
}

export default AddEmployee;