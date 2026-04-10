import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {fetchEmployees,deleteEmployee} from "../features/employees/employeeSlice";

function EmployeeList() {
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.employees);

  const [data, setData]= useState([]);
  const [editId, setEditId]= useState(null);

  const [form,setForm]=useState({
    name: "",
    age: "",
    salary: "",
    position: "",
  });

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  useEffect(() => {
    setData(list);
  }, [list]);

  const handleDelete=(id) => {
    dispatch(deleteEmployee(id));
  };


  return (
    <>
      <h2>Employee List</h2>

      {data.length > 0 ? (
        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Salary</th>
              <th>Position</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((emp) => (
              <tr key={emp.id}>
                {editId === emp.id ? (
                  <>
                    <td>
                      <input
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form,name: e.target.value })
                        }
                      />
                    </td>
                     <td>
                      <input
                        value={form.age}
                        onChange={(e) =>
                        setForm({ ...form, age: e.target.value })
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={form.salary}
                        onChange={(e) =>
                        setForm({ ...form, salary: e.target.value })
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={form.position}
                        onChange={(e) =>
                        setForm({ ...form, position: e.target.value })
                        }
                      />
                    </td>
                    <td>
                      <button onClick={() => handleUpdate(emp.id)}>
                        Save
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{emp.name}</td>
                    <td>{emp.age}</td>
                    <td>₹{emp.salary}</td>
                    <td>{emp.position}</td>

                    <td>
                      <button onClick={() => handleEdit(emp)}>
                        Edit
                      </button>

                      <button onClick={() => handleDelete(emp.id)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No Employees</p>
      )}
    </>
  );
}

export default EmployeeList;