import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees, deleteEmployee,updateEmployee,} from "../features/employees/employeeSlice";

function EmployeeList() {
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.employees);

  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [promoteId, setPromoteId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    age: "",
    salary: "",
    position: "",
  });

  const positions = ["Employee", "Senior", "Manager", "HR"];

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  useEffect(() => {
    setData(list);
  }, [list]);

  const handleDelete = (id) => {
    dispatch(deleteEmployee(id));
  };

  const handleEdit = (emp) => {
    setEditId(emp.id);
    setForm(emp);
  };

  const handleUpdate = (id) => {
    dispatch(updateEmployee({ id, data: form }));
    setEditId(null);
  };

  return (
    <div>
      <h2>Employee List</h2>

      {data.length === 0 ? (
        <p>No Employees</p>
      ) : (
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
                          setForm({ ...form, name: e.target.value })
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
                      <select
                        value={form.position}
                        onChange={(e) =>
                          setForm({ ...form, position: e.target.value })
                        }
                      >
                        {positions.map((pos, i) => (
                          <option key={i} value={pos}>
                            {pos}
                          </option>
                        ))}
                      </select>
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

                      {/* promote trigger */}
                      <button onClick={() => setPromoteId(emp.id)}>
                        Promote
                      </button>

                      {promoteId === emp.id && (
                        <select
                          onChange={(e) => {
                            dispatch(
                              updateEmployee({
                                id: emp.id,
                                data: { position: e.target.value },
                              })
                            );
                            setPromoteId(null);
                          }}
                        >
                          <option value="">Select Position</option>

                          {positions.map((pos, i) => (
                            <option key={i} value={pos}>
                              {pos}
                            </option>
                          ))}
                        </select>
                      )}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeList;